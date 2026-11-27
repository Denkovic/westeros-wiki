/** Titled block used on detail pages and the home page. */
export default function Section({ title, children, className = '' }) {
  return (
    <section className={`border-t border-line pt-6 ${className}`}>
      <h2 className="mb-4 text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
