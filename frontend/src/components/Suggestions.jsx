export default function Suggestions({ items, onPick }) {
  if (!items?.length) return null;
  return (
    <div className="ml-11 mt-1 flex flex-col items-start gap-2">
      <p className="text-sm text-wine-700">Related questions</p>
      {items.map((q) => (
        <button
          key={q}
          dir="auto"
          onClick={() => onPick(q)}
          className="rounded-full border border-wine-700 bg-white px-4 py-1.5 text-start text-sm text-wine-900 transition hover:bg-wine-900 hover:text-white"
        >
          {q}
        </button>
      ))}
    </div>
  );
}
