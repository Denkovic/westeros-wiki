/** Definition list of label/value pairs. Rows without a value are skipped. */
export default function Facts({ items }) {
  const rows = items.filter((item) => item.value && (!Array.isArray(item.value) || item.value.length > 0));
  if (rows.length === 0) return <p className="text-ash">No details recorded.</p>;

  return (
    <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {rows.map((row) => (
        <div key={row.label}>
          <dt className="text-sm font-semibold text-ash">{row.label}</dt>
          <dd className="mt-0.5">{Array.isArray(row.value) ? row.value.join(', ') : row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
