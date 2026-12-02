// One-view overview of the trail, shown first on /trail: a winding path through the zones, one mascot per stop,
// what each stage is for in plain words, the questions leadership should be able to answer, and what you leave with.
// Written for non-technical readers (CEO, CFO). Copy lives in trail.md and zones/*.md (`overview.*`, `goal`, `think.*`, `outcome`).

import { Nimbus, ZoneMascot } from "./characters";
import { Flag } from "./icons";
import { TRAIL, ZONES } from "@/lib/curriculum";

/** Desktop only: this column's piece of the path. Pieces meet at mid-height with a flat tangent, so they join smoothly;
 * `y` is where the path crosses the column centre (the pin), `from`/`to` trim it for the first and last columns. */
function Segment({ y, from = 0, to = 100 }: { y: number; from?: number; to?: number }) {
  const d = `M${from} 56 C${from + (50 - from) / 2} 56 ${from + (50 - from) / 2} ${y} 50 ${y} S${50 + (to - 50) / 2} 56 ${to} 56`;
  return (
    <svg className="jr-seg" viewBox="0 0 100 112" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

const pinY = (i: number) => (i % 2 ? 72 : 40);

export default function JourneyOverview() {
  const o = TRAIL.overview;
  return (
    <section className="journey" aria-labelledby="journey-title">
      <header className="jr-head">
        <h2 id="journey-title">{o.title}</h2>
        <p>{o.lead}</p>
      </header>

      <div className="jr-track">
        <p className="jr-end jr-start"><Segment y={56} from={50} /><span className="jr-dot"><Nimbus size={44} /></span><span>{o.start}</span></p>
        <ol className="jr-stops">
          {ZONES.map((z, i) => (
            <li key={z.key} className="jr-stop" style={{ "--zc": z.color, "--zt": z.tint, "--py": `${pinY(i)}px` } as React.CSSProperties}>
              <Segment y={pinY(i)} />
              <span className="jr-pin"><ZoneMascot who={z.mascot} size={64} /></span>
              <div className="jr-body">
                <h3><span className="jr-n">{i + 1}</span>{z.name}</h3>
                <p className="jr-range">{z.sub}<small>{z.range.replace(/^Zone \d+ · m/, "M")}</small></p>
                <p className="jr-goal">{z.goal}</p>
                <p className="jr-ask">Questions to answer</p>
                <ul>{z.think.map((q) => <li key={q}>{q}</li>)}</ul>
                <p className="jr-out"><Flag /><span><b>You leave with</b> {z.outcome}</span></p>
              </div>
            </li>
          ))}
        </ol>
        <p className="jr-end jr-finish"><Segment y={56} to={50} /><span className="jr-dot jr-flag"><Flag /></span><span>{o.end}</span></p>
      </div>
    </section>
  );
}
