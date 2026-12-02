// Course structure for Agent Path, on the Trailhead model (decision 0006):
// one trail -> modules -> units. Each module earns one badge; points and badges give the learner's rank.
// Types and helpers only. The data comes from content/03-lessons/ through the content pipeline (decision 0008):
// edit the Markdown, never lib/generated/.

import { DELIVERABLES, MODULES, TRAIL } from "./generated/content";

export { DELIVERABLES, MODULES, TRAIL };

export interface CourseModule {
  /** Module number, 1 to N without gaps (checked by the content build). */
  n: number;
  /** Accent colour of the module (tags, mascot, overview). */
  color: string;
  /** Guide character of the module (components/characters.tsx). */
  mascot: "Plug" | "Ward" | "Cap" | "Loop";
  title: string;
  sub: string;
  /** Key topics of the module. */
  topics: string[];
  /** The module's units, in order. */
  units: readonly UnitKind[];
  /** Units not needed for the badge (they need code); their points are a bonus (decision 0009). */
  optional: readonly UnitKind[];
  badge: { name: string; how: string };
  /** One-view overview on /trail, for non-technical readers: what the module is for, the question
   * leadership should be able to answer, and the document the learner leaves with. */
  overview: { goal: string; ask: string; outcome: string };
}

/** Unit kinds, in the order they appear in a module. */
export type UnitKind = "History" | "Concept" | "Case study" | "Lab" | "Deliverable";

export const MAX_MODULE = MODULES.length;

export const getModule = (n: number) => MODULES.find((m) => m.n === n);
/** Units of module `n` (none for an unknown module). */
export const unitsOf = (n: number): readonly UnitKind[] => getModule(n)?.units ?? [];
/** True when unit `u` (0-based) of module `n` is optional. */
export const isOptionalUnit = (n: number, u: number) => {
  const kind = unitsOf(n)[u];
  return !!kind && (getModule(n)?.optional.includes(kind) ?? false);
};
/** Indexes of the units module `n` needs for its badge. */
export const requiredUnitsOf = (n: number) => unitsOf(n).map((_, u) => u).filter((u) => !isOptionalUnit(n, u));

export interface Deliverable { title: string; desc: string; module: number; tint: string }
