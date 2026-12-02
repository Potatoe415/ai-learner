# DECISIONS INDEX

One line per decision. Read this file, then open only the relevant decision.
Decision files are append-only. To change a decision, add a new one that supersedes it.
Template: `docs/_templates/DECISION.md`.

| # | Date | Title | Status |
|---|---|---|---|
| 0001 | 2026-11-10 | Context architecture bootstrap v10.1 | Accepted |
| 0002 | 2026-11-10 | Next.js and TypeScript for the web app | Accepted |
| 0003 | 2026-11-10 | Learner progress in browser localStorage | Accepted |
| 0004 | 2026-11-10 | English-first interface, French later | Accepted |
| 0005 | 2026-11-11 | Lesson content as typed TypeScript objects, one file per level | Superseded by 0008 |
| 0006 | 2026-11-11 | Trailhead model: one trail, modules, badges, points and ranks | Accepted (module count superseded by 0007, totals and rank points by 0009, zones removed by 0010) |
| 0007 | 2026-11-11 | Eight modules, one per MIT module | Accepted |
| 0008 | 2026-11-11 | All site content from Markdown, through a staged, stateless pipeline | Accepted |
| 0009 | 2026-11-11 | Optional units: code units are a bonus, not needed for the badge | Accepted |
| 0010 | 2026-12-02 | Path > module > unit: no zone level | Accepted |

## When to log a decision
Any of:
- Locks in a technology, library, or vendor.
- Changes the data model, data ownership, or access model.
- Changes module boundaries or dependency directions.
- Cannot be reversed in under 30 minutes.
- Contradicts or supersedes an earlier decision.

If unsure, add an Open_Question to `STATE.md` instead.
