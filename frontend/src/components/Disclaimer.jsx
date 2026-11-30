export default function Disclaimer({ items }) {
  if (!items?.length) return null;
  return (
    <div role="note" className="mt-3 rounded-lg border border-gold-400 bg-gold-300/30 p-3 text-sm text-wine-900">
      <p className="mb-1 font-semibold">Important notice</p>
      {items.map((d, i) => (
        <p key={i} dir="auto" className="text-start">{d}</p>
      ))}
    </div>
  );
}