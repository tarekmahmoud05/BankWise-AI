import ReactMarkdown from "react-markdown";
import { Avatar } from "./TypingIndicator";
import Sources from "./Sources";
import Disclaimer from "./Disclaimer";
import Suggestions from "./Suggestions";

// every block picks its own direction, so Arabic and English paragraphs in one reply both look right
const withDir = (Tag) => ({ node, ...props }) => <Tag dir="auto" {...props} />;
const mdComponents = {
  p: withDir("p"), ul: withDir("ul"), ol: withDir("ol"), li: withDir("li"),
  h1: withDir("h1"), h2: withDir("h2"), h3: withDir("h3"), td: withDir("td"), th: withDir("th"),
  a: ({ node, ...props }) => <a {...props} target="_blank" rel="noreferrer" />,
};

export default function Message({ msg, onPick, onRetry, showSuggestions }) {
  if (msg.role === "user") {
    return (
      <div className="flex justify-end">
        <div
          dir="auto"
          className="max-w-[85%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-wine-900 px-4 py-2.5 text-start text-white shadow-sm"
        >
          {msg.content}
        </div>
      </div>
    );
  }

  if (msg.role === "error") {
    return (
      <div className="flex items-start gap-3">
        <Avatar />
        <div className="rounded-2xl rounded-tl-sm border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900">
          <p className="font-medium">Message not delivered</p>
          <p className="mt-0.5">{msg.content} Check that the backend is running, then try again.</p>
          <button
            onClick={onRetry}
            className="mt-2 rounded-md border border-red-400 px-3 py-1 font-medium transition hover:bg-red-100"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-start gap-3">
        <Avatar />
        <div
          className={`min-w-0 max-w-[85%] rounded-2xl rounded-tl-sm border bg-white px-4 py-3 shadow-sm ${
            msg.abstained ? "border-gold-400" : "border-wine-100"
          }`}
        >
          <div className="md break-words">
            <ReactMarkdown components={mdComponents}>{msg.content}</ReactMarkdown>
          </div>
          <Disclaimer items={msg.disclaimers} />
          <Sources sources={msg.sources} />
        </div>
      </div>
      {showSuggestions && <Suggestions items={msg.suggestions} onPick={onPick} />}
    </>
  );
}