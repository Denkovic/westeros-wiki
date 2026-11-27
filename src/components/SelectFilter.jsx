/** A labelled <select>. `options` is a list of { value, label }. */
export default function SelectFilter({ id, label, value, onChange, options }) {
  return (
    <div className="min-w-[10rem] flex-1">
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-ash">{label}</label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-sm border border-line bg-paper px-3 py-2"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
}
