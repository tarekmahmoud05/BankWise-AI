import { useCallback, useEffect, useRef, useState } from "react";
import { checkHealth, resetSession, sendChat } from "./api";
import { API_URL } from "./constants";
import Header from "./components/Header";
import Welcome from "./components/Welcome";
import Message from "./components/Message";
import TypingIndicator from "./components/TypingIndicator";
import Composer from "./components/Composer";

const newSessionId = () =>
  crypto?.randomUUID ? crypto.randomUUID() : `s-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

let nextId = 1;
const mk = (role, content, extra = {}) => ({ id: nextId++, role, content, ...extra });

export default function App() {
  const [sessionId, setSessionId] = useState(newSessionId);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [serverDown, setServerDown] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    checkHealth().then(() => setServerDown(false)).catch(() => setServerDown(true));
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  const send = useCallback(
    async (text) => {
      const message = text.trim();
      if (!message || loading) return;
      setMessages((m) => [...m.filter((x) => x.role !== "error"), mk("user", message)]);
      setLoading(true);
      try {
        const r = await sendChat(sessionId, message);
        setServerDown(false);
        setMessages((m) => [
          ...m,
          mk("assistant", r.answer || r.reply, {
            sources: r.sources || [],
            disclaimers: r.disclaimers || [],
            suggestions: r.suggestions || [],
            abstained: !!r.abstained,
          }),
        ]);
      } catch (err) {
        setServerDown(err.status === 0);
        setMessages((m) => [...m, mk("error", err.message, { retryText: message })]);
      } finally {
        setLoading(false);
      }
    },
    [sessionId, loading]
  );

  const newChat = async () => {
    resetSession(sessionId).catch(() => {});
    setSessionId(newSessionId());
    setMessages([]);
    setLoading(false);
  };

  const lastAssistantId = [...messages].reverse().find((m) => m.role === "assistant")?.id;
  const lastIsAssistant = messages.length > 0 && messages[messages.length - 1].role === "assistant";

  return (
    <div className="flex h-full flex-col">
      <Header onNewChat={newChat} canReset={messages.length > 0} />

      {serverDown && (
        <div className="border-b border-gold-400 bg-gold-300/40 px-4 py-2 text-center text-sm text-wine-900">
          Cannot reach the BankWise server at <b>{API_URL}</b>. Start it with{" "}
          <code className="rounded bg-white/70 px-1">uvicorn chatbot.api:app --reload</code>
        </div>
      )}

      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto flex min-h-full max-w-3xl flex-col px-4 py-6">
          {messages.length === 0 && !loading ? (
            <Welcome onPick={send} />
          ) : (
            <div className="flex flex-col gap-5">
              {messages.map((m) => (
                <Message
                  key={m.id}
                  msg={m}
                  onPick={send}
                  onRetry={() => send(m.retryText)}
                  showSuggestions={m.id === lastAssistantId && lastIsAssistant && !loading}
                />
              ))}
              {loading && <TypingIndicator />}
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </main>

      <Composer onSend={send} disabled={loading} />
    </div>
  );
}