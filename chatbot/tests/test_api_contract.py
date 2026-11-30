"""What a browser front end relies on: CORS, and the bank disclaimer arriving as its own field."""
from fastapi.testclient import TestClient

from chatbot import config
from chatbot.agent import BankWiseAgent
from chatbot.api import create_app
from chatbot.retriever import Retriever
from .conftest import ScriptedLLM, make_hit, say, tool_call
from .test_agent import PERSONAL

REACT = "http://localhost:5173"
DISCLAIMER = "هذه إفادة مبدئية غير ملزمة"


def client_with(steps, hits=(), origins=(REACT,), monkeypatch=None):
    monkeypatch.setattr(config, "CORS_ORIGINS", list(origins))
    agent = BankWiseAgent(ScriptedLLM(steps), Retriever(search_fn=lambda q, k, p: list(hits), min_score=0.5))
    return TestClient(create_app(agent))


# ---------------------------------------------------------------- CORS
def test_preflight_from_an_allowed_origin_is_accepted(monkeypatch):
    with client_with([], monkeypatch=monkeypatch) as c:
        r = c.options("/chat", headers={"Origin": REACT, "Access-Control-Request-Method": "POST",
                                        "Access-Control-Request-Headers": "content-type"})
    assert r.status_code == 200
    assert r.headers["access-control-allow-origin"] == REACT
    assert "POST" in r.headers["access-control-allow-methods"]


def test_preflight_from_another_origin_is_rejected(monkeypatch):
    with client_with([], monkeypatch=monkeypatch) as c:
        r = c.options("/chat", headers={"Origin": "http://evil.example", "Access-Control-Request-Method": "POST"})
    assert r.status_code == 400 and "access-control-allow-origin" not in r.headers


def test_chat_response_carries_the_cors_header_for_the_allowed_origin(monkeypatch):
    with client_with([tool_call("search_faq", query="x"), say("تمام [S1].")],
                     hits=[make_hit()], monkeypatch=monkeypatch) as c:
        r = c.post("/chat", json={"session_id": "u", "message": "سؤال"}, headers={"Origin": REACT})
    assert r.status_code == 200 and r.headers["access-control-allow-origin"] == REACT


def test_origins_come_from_the_config_list(monkeypatch):
    with client_with([], origins=("https://bankwise.example",), monkeypatch=monkeypatch) as c:
        ok = c.get("/health", headers={"Origin": "https://bankwise.example"})
        no = c.get("/health", headers={"Origin": REACT})
    assert ok.headers["access-control-allow-origin"] == "https://bankwise.example"
    assert "access-control-allow-origin" not in no.headers


# ---------------------------------------------------------------- disclaimers as a separate field
def test_eligibility_reply_exposes_the_disclaimer_separately(monkeypatch):
    steps = [tool_call("check_personal_loan_eligibility", **PERSONAL), say("أنت مؤهل مبدئياً.")]
    with client_with(steps, monkeypatch=monkeypatch) as c:
        r = c.post("/chat", json={"session_id": "u", "message": "عايز قرض شخصي 200 ألف"}).json()
    assert r["disclaimers"] and DISCLAIMER in r["disclaimers"][0]
    assert DISCLAIMER in r["reply"]                         # still part of the full text (Streamlit uses it)
    assert DISCLAIMER not in r["answer"]                    # the body alone does NOT carry it -> front end must show the field


def test_faq_reply_has_no_disclaimers(monkeypatch):
    with client_with([tool_call("search_faq", query="x"), say("تمام [S1].")],
                     hits=[make_hit()], monkeypatch=monkeypatch) as c:
        r = c.post("/chat", json={"session_id": "u", "message": "سؤال"}).json()
    assert r["disclaimers"] == []


def test_need_more_info_has_no_disclaimer(monkeypatch):
    partial = {k: v for k, v in PERSONAL.items() if k != "tenor_months"}
    steps = [tool_call("check_personal_loan_eligibility", **partial), say("على كام شهر؟")]
    with client_with(steps, monkeypatch=monkeypatch) as c:
        r = c.post("/chat", json={"session_id": "u", "message": "عايز قرض شخصي"}).json()
    assert r["disclaimers"] == []


# ---------------------------------------------------------------- the bare address
def test_root_redirects_to_the_interactive_docs(monkeypatch):
    with client_with([], monkeypatch=monkeypatch) as c:
        r = c.get("/", follow_redirects=False)
        docs = c.get("/", follow_redirects=True)
    assert r.status_code in (302, 307) and r.headers["location"] == "/docs"
    assert docs.status_code == 200 and "swagger" in docs.text.lower()
