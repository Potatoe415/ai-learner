"use client";

// Trail page, laid out like a Petit Path path page: the one-view overview, a sticky trail card (start / resume),
// a summary of points, level, badges and time, then a dashed timeline with one card per module; each card
// lists its units (decision 0006 for the points and badges model, 0010 for path > module > unit).

import Link from "next/link";
import { useId, useState } from "react";
import { Nimbus, ModuleMascot } from "./characters";
import { ModuleBadge, RankInsignia } from "./badges";
import CompletionCircle from "./CompletionCircle";
import JourneyOverview from "./JourneyOverview";
import { MODULES, TRAIL, getModule, isOptionalUnit, requiredUnitsOf, type CourseModule } from "@/lib/curriculum";
import { unitMinutes, unitTitle } from "@/lib/lessons";
import { RANKS, TRAIL_BONUS_POINTS, TRAIL_MAX_POINTS, maxUnitPoints, moduleBonusPoints, moduleMaxPoints } from "@/lib/scoring";
import { useProgress } from "@/lib/progress";

const fmt = (n: number) => n.toLocaleString("en-US");
const fmtDate = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
export const fmtMinutes = (m: number) => {
  if (m < 60) return `~${m} mins`;
  const h = Math.floor(m / 60);
  return `~${h} ${h === 1 ? "hr" : "hrs"}${m % 60 ? ` ${m % 60} mins` : ""}`;
};

const TOP = RANKS[RANKS.length - 1];

// Time and % done count the required units only: optional units (decision 0009) can be skipped.
const moduleMinutes = (m: number) => requiredUnitsOf(m).reduce((sum, u) => sum + unitMinutes(m, u), 0);

/** Share of a module's required units done (0..1). */
function useModuleRatio() {
  const p = useProgress();
  return (m: number) => {
    const req = requiredUnitsOf(m);
    return req.filter((u) => p.isUnitDone(m, u)).length / req.length;
  };
}

function UnitRow({ mod, u }: { mod: CourseModule; u: number }) {
  const p = useProgress();
  const done = p.isUnitDone(mod.n, u);
  const optional = isOptionalUnit(mod.n, u);
  return (
    <li className="mrow">
      <CompletionCircle ratio={done ? 1 : 0} size={24} label={done ? "Done" : "Not done"} />
      <div className="grow">
        <p className="tag">{optional && <span className="optional-tag">Optional</span>}{mod.units[u]}</p>
        <Link href={`/module/${mod.n}?unit=${u}`} className="mlink">{unitTitle(mod.n, u)}</Link>
        <p className="mmeta">
          {done ? `+${fmt(p.unitValue(mod.n, u))} points earned` : `+${fmt(maxUnitPoints(mod.n, u))} ${optional ? "bonus " : ""}points`} · {fmtMinutes(unitMinutes(mod.n, u))}
        </p>
      </div>
    </li>
  );
}

function ModuleCard({ mod, open: startOpen }: { mod: CourseModule; open: boolean }) {
  const p = useProgress();
  const ratio = useModuleRatio()(mod.n);
  const [toggled, setToggled] = useState<boolean | null>(null);
  const open = toggled ?? startOpen;
  const id = useId();
  const done = p.isModuleDone(mod.n);
  const date = p.badgeDate(mod.n);
  const isCurrent = mod.n === p.currentModule && !done;
  const bonus = moduleBonusPoints(mod.n);
  const req = requiredUnitsOf(mod.n);
  return (
    <li>
      <span className="tl-dot"><CompletionCircle ratio={ratio} size={32} label={`${req.filter((u) => p.isUnitDone(mod.n, u)).length}/${req.length} units`} /></span>
      <article className="zcard">
        <div className="zhead">
          <ModuleBadge module={mod.n} earned={done} size={56} />
          <div className="grow">
            <p className="tag" style={{ color: mod.color }}>Module {mod.n}{isCurrent && <> · <b className="next-up">Next up</b></>}</p>
            <h2><Link href={`/module/${mod.n}`} className="zlink">{mod.title}</Link></h2>
            <p className="zsub" style={{ color: mod.color }}>{mod.sub}</p>
            <p className="zdesc">Badge: {mod.badge.name}. {mod.badge.how}</p>
          </div>
          <ModuleMascot who={mod.mascot} size={48} />
        </div>
        <p className="zmeta">
          <span className="gain">{done ? `+${fmt(p.modulePoints(mod.n))} points` : `+${fmt(moduleMaxPoints(mod.n))} points${bonus ? ` + ${fmt(bonus)} bonus` : ""}`}</span> · {done && date ? `Completed ${fmtDate(date)}` : fmtMinutes(moduleMinutes(mod.n))} · {mod.units.length} units
        </p>
        <button type="button" className="ztoggle" aria-expanded={open} aria-controls={id} onClick={() => setToggled(!open)}>
          {open ? "Hide units" : `Show ${mod.units.length} units`}
        </button>
        {open && <ul id={id} className="mrows">{mod.units.map((_, u) => <UnitRow key={u} mod={mod} u={u} />)}</ul>}
      </article>
    </li>
  );
}

export default function TrailView() {
  const p = useProgress();
  const current = getModule(p.currentModule)!;
  const doneCount = p.completedModules.length;
  const unitsDone = MODULES.reduce((n, m) => n + requiredUnitsOf(m.n).filter((u) => p.isUnitDone(m.n, u)).length, 0);
  const unitsTotal = MODULES.reduce((n, m) => n + requiredUnitsOf(m.n).length, 0);
  const pct = Math.round((unitsDone / unitsTotal) * 100);
  const minutesLeft = MODULES.reduce((sum, m) => sum + requiredUnitsOf(m.n).reduce((s, u) => s + (p.isUnitDone(m.n, u) ? 0 : unitMinutes(m.n, u)), 0), 0);
  const finished = doneCount === MODULES.length;
  // The current module starts open, as the first unit does on Petit Path.
  const openModule = finished ? 0 : current.n;
  const firstOpen = current.units.findIndex((_, u) => !p.isUnitDone(current.n, u));

  return (
    <main className="path-page">
      <JourneyOverview />
      <aside className="path-card">
        <div className="row between" style={{ alignItems: "flex-start" }}>
          <Nimbus size={88} />
          <span className="ptag">Trail</span>
        </div>
        <h1>{TRAIL.name}</h1>
        <p className="desc">{TRAIL.desc}</p>
        {finished ? (
          <Link className="cta block" href="/profile">See my badges</Link>
        ) : (
          <>
            <Link className="cta block" href={`/module/${current.n}${firstOpen > 0 ? `?unit=${firstOpen}` : ""}`}>{p.points > 0 ? "Continue" : "Start"}</Link>
            <p className="next">Next: module {current.n} · {current.title}</p>
          </>
        )}
      </aside>

      <section className="path-summary" aria-label="Trail summary">
        <dl className="sumgrid">
          <div><dt>Points</dt><dd>{fmt(p.points)} <small>/ {fmt(TRAIL_MAX_POINTS)}{TRAIL_BONUS_POINTS > 0 ? ` + ${fmt(TRAIL_BONUS_POINTS)} bonus` : ""}</small></dd></div>
          <div><dt>Level</dt><dd><Link href="/profile">{p.rank.n} · {p.rank.name}</Link></dd></div>
          <div><dt>Badges</dt><dd>{doneCount} <small>/ {MODULES.length}</small></dd></div>
          <div><dt>Time left</dt><dd>{finished ? "Done" : fmtMinutes(minutesLeft)}</dd></div>
        </dl>
        <div className="pbar">
          <div className="track" role="progressbar" aria-label="Trail progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}><div style={{ width: `${pct}%` }} /></div>
          <span>{doneCount} of {MODULES.length} badges · {pct}%</span>
        </div>
      </section>

      <ol className="tl" aria-label="Modules">
        {MODULES.map((m) => <ModuleCard key={m.n} mod={m} open={m.n === openModule} />)}
        <li>
          <span className="tl-dot"><CompletionCircle ratio={finished ? 1 : 0} size={32} label={finished ? "Trail complete" : "Not reached yet"} /></span>
          <section className="summit">
            <RankInsignia n={TOP.n} name={TOP.name} color={TOP.color} size={96} />
            <div className="col">
              <p className="tag" style={{ color: "var(--brand)" }}>End of the trail · Level {TOP.n}</p>
              <h2>At the finish line, you hold your own adoption plan.</h2>
              <p>Stack choice, cost model, NIST security posture, Crawl-Walk-Run rollout, guardrails and executive KPIs: a complete file ready to present to a committee.</p>
            </div>
          </section>
        </li>
      </ol>
    </main>
  );
}
