export function Logo({ size = 36 }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-lg bg-wine-950 ring-1 ring-gold-500"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" width={size * 0.62} height={size * 0.62}>
        <path d="M32 12 12 24h40L32 12Zm-16 16v14h6V28h-6Zm13 0v14h6V28h-6Zm13 0v14h6V28h-6ZM12 46v6h40v-6H12Z" fill="#c9a24b" />
      </svg>
    </div>
  );
}

export default function Header({ onNewChat, canReset }) {
  return (
    <header className="border-b-2 border-gold-500 bg-wine-900 text-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Logo />
          <div className="leading-tight">
            <h1 className="text-lg font-semibold">BankWise AI</h1>
            <p className="text-xs text-wine-100/80">Banque Misr virtual assistant</p>
          </div>
        </div>
        <button
          onClick={onNewChat}
          disabled={!canReset}
          className="rounded-lg border border-gold-500 px-3 py-1.5 text-sm font-medium text-gold-300 transition hover:bg-gold-500 hover:text-wine-950 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-gold-300"
        >
          New chat
        </button>
      </div>
    </header>
  );
}