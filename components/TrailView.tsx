"use client";

// Trail page, laid out like a Petit Path path page: a sticky trail card (start / resume), a summary of
// points, level, badges and time, then a dashed timeline with one card per zone; each zone lists its
// modules as badge rows (decision 0006 for the points and badges model).

import Link from "next/link";
import { useId, useState } from "react";
import { Nimbus, ZoneMascot } from "./characters";
import { Flag } from "./icons";
import { ModuleBadge, RankInsignia } from "./badges";
import CompletionCircle from "./CompletionCircle";
import JourneyOverview from "./JourneyOverview";
import { MODULES, TRAIL, ZONES, getModule, modulesOfZone, requiredUnitsOf, type CourseModule, type Zone } from "@/lib/curriculum";
import { unitMinutes } from "@/lib/lessons";
import { RANKS, TRAIL_BONUS_POINTS, TRAIL_MAX_POINTS, moduleBonusPoints, moduleMaxPoints } from "@/lib/scoring";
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

function ModuleRow({ mod }: { mod: CourseModule }) {
  const p = useProgress();
  const ratio = useModuleRatio()(mod.n);
  const done = p.isModuleDone(mod.n);
  const date = p.badgeDate(mod.n);
  const isCurrent = mod.n === p.currentModule && !done;
  const bonus = moduleBonusPoints(mod.n);
  const req = requiredUnitsOf(mod.n);
  return (
    <li className="mrow">
      <ModuleBadge module={mod.n} earned={done} size={44} />
      <div className="grow">
        <p className="tag">Module {mod.n} · Badge{isCurrent && <> · <b>Next up</b></>}</p>
        <Link href={`/module/${mod.n}`} className="mlink">{mod.title}</Link>
        <p className="msub">{mod.sub}. Badge: {mod.badge.name}.</p>
        <p className="mmeta">
          {done ? `+${fmt(p.modulePoints(mod.n))} points` : `+${fmt(moduleMaxPoints(mod.n))} points${bonus ? ` + ${fmt(bonus)} bonus` : ""}`} · {done && date ? `Completed ${fmtDate(date)}` : fmtMinutes(moduleMinutes(mod.n))}
        </p>
      </div>
      <CompletionCircle ratio={ratio} size={28} label={`${req.filter((u) => p.isUnitDone(mod.n, u)).length}/${req.length} units`} />
    </li>
  );
}

function ZoneCard({ zone, index, open: startOpen }: { zone: Zone; index: number; open: boolean }) {
  const p = useProgress();
  const ratioOf = useModuleRatio();
  const [toggled, setToggled] = useState<boolean | null>(null);
  const open = toggled ?? startOpen;
  const id = useId();
  const mods = modulesOfZone(zone.key);
  const badges = mods.filter((m) => p.isModuleDone(m.n)).length;
  const ratio = mods.reduce((s, m) => s + ratioOf(m.n), 0) / mods.length;
  const points = mods.reduce((s, m) => s + moduleMaxPoints(m.n), 0);
  const minutes = mods.reduce((s, m) => s + moduleMinutes(m.n), 0);
  return (
    <li>
      <span className="tl-dot"><CompletionCircle ratio={ratio} size={32} label={`${badges}/${mods.length} badges`} /></span>
      <article className="zcard">
        <div className="zhead">
          <ZoneMascot who={zone.mascot} size={56} />
          <div className="grow">
            <p className="tag" style={{ color: zone.color }}>Zone {index + 1}</p>
            <h2>{zone.name}</h2>
            <p className="zsub" style={{ color: zone.color }}>{zone.sub}</p>
            <p className="zdesc">{zone.desc}</p>
          </div>
        </div>
        <p className="zmeta"><span className="gain">+{fmt(points)} points</span> · {fmtMinutes(minutes)} · {mods.length} {mods.length === 1 ? "module" : "modules"}</p>
        <p className="zboss"><Flag />{zone.boss}</p>
        <button type="button" className="ztoggle" aria-expanded={open} aria-controls={id} onClick={() => setToggled(!open)}>
          {open ? "Hide modules" : `Show ${mods.length} ${mods.length === 1 ? "module" : "modules"}`}
        </button>
        {open && <ul id={id} className="mrows">{mods.map((m) => <ModuleRow key={m.n} mod={m} />)}</ul>}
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
  // The zone of the current module starts open, as the first unit does on Petit Path.
  const openZone = finished ? ZONES[0].key : current.zone;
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

      <ol className="tl" aria-label="Zones">
        {ZONES.map((zone, i) => <ZoneCard key={zone.key} zone={zone} index={i} open={zone.key === openZone} />)}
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
