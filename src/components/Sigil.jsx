import { monogram, sigilColours } from '../utils/helpers';

export default function Sigil({ name, single = false, className = 'h-14 w-12' }) {
  const [field, charge] = sigilColours(name);
  const letters = monogram(name, single);
  return (
    <svg viewBox="0 0 48 52" className={className} role="img" aria-label={`Monogram for ${name}`}>
      <path d="M4 4h40v22c0 10-8 16-20 20C12 42 4 36 4 26z" fill={field} stroke={charge} strokeWidth="1.5" />
      <path d="M8 8h32" stroke={charge} strokeWidth="1" opacity="0.5" />
      <text
        x="24"
        y={letters.length > 1 ? 31 : 33}
        textAnchor="middle"
        fontFamily="Cinzel, Georgia, serif"
        fontWeight="700"
        fontSize={letters.length > 1 ? 15 : 20}
        fill={charge}
      >
        {letters}
      </text>
    </svg>
  );
}
