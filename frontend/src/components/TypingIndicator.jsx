export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-3" role="status" aria-label="BankWise AI is typing">
      <Avatar />
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-wine-100 bg-white px-4 py-3.5 shadow-sm">
        {[0, 1, 2].map((i) => (
          <span key={i} className="bw-dot h-2 w-2 rounded-full bg-wine-700" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  );
}

export function Avatar() {
  return (
    <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-wine-900 text-xs font-semibold text-gold-400 ring-1 ring-gold-500">
      BW
    </div>
  );
}