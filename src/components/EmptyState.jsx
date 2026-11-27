export default function EmptyState({ title, children }) {
  return (
    <div className="border border-dashed border-line bg-paper/60 p-10 text-center">
      <p className="font-display text-xl">{title}</p>
      <div className="mt-3 text-ash">{children}</div>
    </div>
  );
}
