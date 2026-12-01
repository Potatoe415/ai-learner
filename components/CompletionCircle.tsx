// Ring that fills with progress (0..1), a check mark once complete (same look as Petit Path).

export default function CompletionCircle({ ratio, size = 28, label }: { ratio: number; size?: number; label: string }) {
  const r = 10;
  const c = 2 * Math.PI * r;
  const complete = ratio >= 1;
  return (
    <svg role="img" aria-label={label} width={size} height={size} viewBox="0 0 24 24" style={{ flex: "none" }}>
      <circle cx="12" cy="12" r={r} fill={complete ? "var(--success)" : "#fff"} stroke="#d9e2ec" strokeWidth="3" />
      {!complete && ratio > 0 && (
        <circle cx="12" cy="12" r={r} fill="none" stroke="var(--success)" strokeWidth="3" strokeDasharray={`${c * ratio} ${c}`} transform="rotate(-90 12 12)" strokeLinecap="round" />
      )}
      {complete && <path d="M7 12.5 L10.5 16 L17 9" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />}
    </svg>
  );
}
