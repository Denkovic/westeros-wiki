/** Explains what failed and offers a way forward. */
export default function ErrorMessage({ title = 'Failed to load data', message, onRetry, children }) {
  return (
    <div role="alert" className="border-l-4 border-wine bg-paper p-6">
      <h2 className="text-lg font-bold text-wine">{title}</h2>
      {message && <p className="mt-1 text-ash">{message}</p>}
      <div className="mt-4 flex flex-wrap gap-3">
        {onRetry && (
          <button type="button" onClick={onRetry} className="rounded-sm bg-iron px-4 py-2 font-semibold text-frost hover:bg-[#683843]">
            Try again
          </button>
        )}
        {children}
      </div>
    </div>
  );
}
