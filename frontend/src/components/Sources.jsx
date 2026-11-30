export default function Sources({ sources }) {
  if (!sources?.length) return null;
  return (
    <details className="mt-3 text-sm text-wine-700">
      <summary className="cursor-pointer select-none font-medium text-wine-800">
        Sources ({sources.length})
      </summary>
      <ul className="mt-2 space-y-1 border-l-2 border-gold-400 pl-3">
        {sources.map((s) => (
          <li key={s.ref || s.id} dir="auto" className="text-start">{s.label}</li>
        ))}
      </ul>
    </details>
  );
}