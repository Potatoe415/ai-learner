"use client";

// Module page, like a Petit Path module page: the badge and its points, the zone guide pointing at
// the next unit, then the module's units as lesson rows (start, continue, replay).

import Link from "next/link";
import { ZoneMascot } from "./characters";
import { ModuleBadge } from "./badges";
import CompletionCircle from "./CompletionCircle";
import { fmtMinutes } from "./TrailView";
import { getModule, getZone, isOptionalUnit, requiredUnitsOf } from "@/lib/curriculum";
import { unitMinutes, unitTitle } from "@/lib/lessons";
import { maxUnitPoints, moduleBonusPoints, moduleMaxPoints } from "@/lib/scoring";
import { useProgress } from "@/lib/progress";

export default function ModuleOverview({ module }: { module: number }) {
  const p = useProgress();
  const mod = getModule(module)!;
  const zone = getZone(mod.zone);
  const done = p.isModuleDone(module);
  // Recommended next: the first required unit not done, else the first optional one.
  const next = requiredUnitsOf(module).find((u) => !p.isUnitDone(module, u)) ?? mod.units.findIndex((_, u) => !p.isUnitDone(module, u));
  const minutes = requiredUnitsOf(module).reduce((s, u) => s + unitMinutes(module, u), 0);
  const bonus = moduleBonusPoints(module);

  return (
    <main className="mod-page">
      <Link href="/trail" className="back">← Back to the trail</Link>
      <header className="mod-head">
        <ModuleBadge module={module} earned={done} size={72} />
        <div className="grow">
          <p className="tag" style={{ color: zone.color }}>Module {module} · {zone.name}</p>
          <h1>{mod.title}</h1>
          <p>{mod.sub}. Badge: <b>{mod.badge.name}</b>.</p>
          <p style={{ marginTop: 4 }}>
            <span className="gain">{done ? `+${p.modulePoints(module).toLocaleString("en-US")} points earned` : `+${moduleMaxPoints(module).toLocaleString("en-US")} points`}</span>
            {!done && bonus > 0 && <span style={{ color: "var(--muted)" }}> + {bonus} bonus</span>}
            <span style={{ color: "var(--muted)" }}> · {fmtMinutes(minutes)}</span>
          </p>
        </div>
      </header>

      <div className="guide">
        <ZoneMascot who={zone.mascot} size={64} />
        <p>{done ? `Badge earned: ${mod.badge.name}. Replay any unit when you like.` : `Next up: ${mod.units[next]}. Let's go!`}</p>
      </div>

      <h2>Units</h2>
      <ol className="lessons">
        {mod.units.map((kind, u) => {
          const unitDone = p.isUnitDone(module, u);
          const recommended = !done && u === next;
          const optional = isOptionalUnit(module, u);
          return (
            <li key={kind} className={`lesson ${recommended ? "next" : ""}`}>
              <CompletionCircle ratio={unitDone ? 1 : 0} size={32} label={unitDone ? "Done" : `Unit ${u + 1}`} />
              <div className="grow">
                {recommended && <p className="tag">Next up</p>}
                <p className="t">{unitTitle(module, u)}</p>
                <p className="m">
                  {optional && <span className="optional-tag">Optional</span>}
                  {kind} · {unitDone ? `+${p.unitValue(module, u)} points earned` : `+${maxUnitPoints(module, u)} ${optional ? "bonus " : ""}points`} · {fmtMinutes(unitMinutes(module, u))}
                </p>
              </div>
              <Link href={`/module/${module}?unit=${u}`} className={`lesson-go ${unitDone ? "done" : ""}`} aria-label={`${unitDone ? "Replay" : "Start"}: ${unitTitle(module, u)}`}>
                {unitDone ? "Replay" : "Start"}
              </Link>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
