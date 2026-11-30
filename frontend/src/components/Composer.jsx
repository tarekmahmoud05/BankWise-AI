import { useEffect, useRef, useState } from "react";
import { DISCLAIMER_NOTE, MAX_INPUT_CHARS } from "../constants";

export default function Composer({ onSend, disabled }) {
  const [text, setText] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [text]);

  useEffect(() => {
    if (!disabled) ref.current?.focus();
  }, [disabled]);

  const submit = () => {
    if (!text.trim() || disabled) return;
    onSend(text);
    setText("");
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <footer className="border-t border-wine-100 bg-white">
      <div className="mx-auto max-w-3xl px-4 pb-3 pt-3">
        <div className="flex items-end gap-2 rounded-xl border border-wine-100 bg-wine-50 p-2 focus-within:border-wine-700">
          <textarea
            ref={ref}
            dir="auto"
            rows={1}
            value={text}
            maxLength={MAX_INPUT_CHARS}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Ask about cards, accounts or loans"
            aria-label="Your message"
            className="max-h-40 flex-1 resize-none bg-transparent px-2 py-1.5 text-start outline-none placeholder:text-wine-700/60"
          />
          <button
            onClick={submit}
            disabled={disabled || !text.trim()}
            aria-label="Send message"
            className="flex h-10 shrink-0 items-center gap-1.5 rounded-lg bg-wine-900 px-4 font-medium text-white transition hover:bg-wine-700 disabled:cursor-not-allowed disabled:bg-wine-100 disabled:text-wine-700/50"
          >
            Send
            <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M3.4 17.6 18 10 3.4 2.4l.1 5.9L13 10l-9.5 1.7-.1 5.9Z" />
            </svg>
          </button>
        </div>
        <p className="mt-2 text-center text-xs text-wine-700/80">{DISCLAIMER_NOTE}</p>
      </div>
    </footer>
  );
}