/** Pill list for short strings such as aliases and titles. */
export default function TagList({ items }) {
  if (!items || items.length === 0) return <p className="text-ash">None recorded.</p>;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-line bg-paper px-3 py-1 text-sm">{item}</li>
      ))}
    </ul>
  );
}
