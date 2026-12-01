// Module badges and rank insignia (presentational SVG). One badge per module, keyed by module number.

const GLYPHS: Record<number, { d: string; fill: string; stroke: string }> = {
  1: { d: "M58 44a14 14 0 1 1-4.5-10.3M55 27v8h-8", fill: "#0E7C7B", stroke: "#fff" },
  2: { d: "M36 32h-6v24h6M52 32h6v24h-6M40 44h8", fill: "#0E7C7B", stroke: "#fff" },
  3: { d: "M38 32v10M50 32v10M34 42h20v4a10 10 0 0 1-20 0ZM44 58v6", fill: "#0E7C7B", stroke: "#fff" },
  4: { d: "M30 42a10 10 0 1 0 20 0a10 10 0 1 0-20 0M47 49L58 60", fill: "#3B3FA8", stroke: "#fff" },
  5: { d: "M36 60V30M36 31h20l-5 6 5 6H36", fill: "#B84E00", stroke: "#fff" },
  6: { d: "M34 58V32h12M44 44h16M54 38l6 6-6 6", fill: "#B84E00", stroke: "#fff" },
  7: { d: "M44 30L57 35V45C57 53 51 58 44 61C37 58 31 53 31 45V35ZM38 45l4 4 8-9", fill: "#7A2E6E", stroke: "#fff" },
  8: { d: "M44 29l4.7 9.6 10.6 1.5-7.7 7.5 1.8 10.5L44 53l-9.4 5 1.8-10.5-7.7-7.5 10.6-1.5Z", fill: "#F2B134", stroke: "#1A2233" },
};

/** Round medallion badge, as in Petit Path: coloured ring, light centre, the module glyph. Grey and faded until earned. */
export function ModuleBadge({ module, earned, size = 92 }: { module: number; earned: boolean; size?: number }) {
  const g = GLYPHS[module];
  // Gold ring (module 8) needs a dark glyph; the others draw the glyph in the ring colour.
  const ink = g.stroke === "#fff" ? g.fill : g.stroke;
  return (
    <span className={`mbadge ${earned ? "" : "locked"}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 88 88" aria-hidden="true">
        <circle cx="44" cy="44" r="40" fill={g.fill} />
        <circle cx="44" cy="44" r="31" fill="#FDF8F0" />
        <path d="M18 30a29 29 0 0 1 14-14" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" />
        <path d={g.d} fill="none" stroke={ink} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

const starPath = (cx: number, cy: number, r: number) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.45;
    return `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`;
  });
  return `M${pts.join("L")}Z`;
};

/** Round rank insignia (matches the module medallions): the level number, one star per level, the rank name on a ribbon. */
export function RankInsignia({ n, name, color, size = 180 }: { n: number; name: string; color: string; size?: number }) {
  const stars = Array.from({ length: n }, (_, i) => 100 + (i - (n - 1) / 2) * 26);
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" role="img" aria-label={`Level ${n}: ${name}`}>
      <circle cx="100" cy="100" r="92" fill={color} />
      <circle cx="100" cy="100" r="76" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" />
      <text x="100" y="78" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="800" fontSize="40" fill="#fff">{n}</text>
      {stars.map((x) => <path key={x} d={starPath(x, 104, 12)} fill="#F2B134" stroke="#1F2A44" strokeWidth="2" strokeLinejoin="round" />)}
      <rect x="14" y="122" width="172" height="34" rx="17" fill="#1F2A44" />
      <text x="100" y="145" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="800" fontSize={name.length > 12 ? 13 : 19} letterSpacing={name.length > 12 ? 0.5 : 1.5} fill="#fff">{name.toUpperCase()}</text>
    </svg>
  );
}
