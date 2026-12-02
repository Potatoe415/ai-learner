// One-view overview of the trail, shown first on /trail: the 8 modules on a winding path. Each stop says what the module is for, the question leadership should be able to answer, and the
// document the learner leaves with. Written for non-technical readers (CEO, CFO). A map, not progress: badges always show
// in colour; progress lives in the summary and module cards below.
// Copy lives in trail.md (`overview.*`) and module-<n>/module.md (`overview.goal|ask|outcome`).

import Link from "next/link";
import { Nimbus } from "./characters";
import { ModuleBadge } from "./badges";
import { Flag } from "./icons";
import { MODULES, TRAIL } from "@/lib/curriculum";

const PER_ROW = 4;

/** Desktop only: this column's piece of the path. Pieces meet at the column edges at mid-height with a flat tangent,
 * so they join smoothly; `y` is where the path crosses the column centre, where the badge sits. */
function Segment({ y }: { y: number }) {
  return (
    <svg className="jr-seg" viewBox="0 0 100 112" preserveAspectRatio="none" aria-hidden="true">
      <path d={`M0 56 C25 56 25 ${y} 50 ${y} S75 56 100 56`} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

const pinY = (i: number) => (i % 2 ? 72 : 40);

export default function JourneyOverview() {
  const o = TRAIL.overview;
  const rows = Array.from({ length: Math.ceil(MODULES.length / PER_ROW) }, (_, r) => MODULES.slice(r * PER_ROW, (r + 1) * PER_ROW));

  return (
    <section className="journey" aria-labelledby="journey-title">
      <header className="jr-head">
        <h2 id="journey-title">{o.title}</h2>
        <p>{o.lead}</p>
      </header>

      <div className="jr-track">
        <p className="jr-end jr-start"><Nimbus size={40} /><span>{o.start}</span></p>
        {rows.map((row, r) => (
          <ol key={r} className="jr-row" start={row[0].n}>
            {row.map((m) => (
              <li key={m.n} className="jr-stop" style={{ "--zc": m.color, "--py": `${pinY(m.n - 1)}px` } as React.CSSProperties}>
                <Segment y={pinY(m.n - 1)} />
                <span className="jr-pin"><ModuleBadge module={m.n} earned size={56} /></span>
                <div className="jr-body">
                  <p className="jr-n">Module {m.n}</p>
                  <h3><Link href={`/module/${m.n}`}>{m.title}</Link></h3>
                  <p className="jr-goal">{m.overview.goal}</p>
                  <p className="jr-ask">{m.overview.ask}</p>
                  <p className="jr-out"><Flag /><span><b>You leave with</b> {m.overview.outcome}</span></p>
                </div>
              </li>
            ))}
          </ol>
        ))}
        <p className="jr-end jr-finish"><span className="jr-flag"><Flag /></span><span>{o.end}</span></p>
      </div>
    </section>
  );
}
