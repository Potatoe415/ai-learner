# 0010 — Path > module > unit: no zone level

Date: 2026-12-02
Status: Accepted
Decision: The site has three levels only, the trail (path), its modules and their units; the four zones (Workshop, Fortress, Field, Summit) are removed everywhere.
Context: The user asked to keep only path > module > submodule. Zones were a visual grouping (decision 0006) shown in the side menu, the trail timeline and the one-view overview.
Rationale: One fewer level makes the course easier to read for non-technical readers, and the 8 modules map one to one onto the MIT modules (decision 0007), so zones added no structure of their own.
Consequences: Each module carries its own `color` and `mascot` in module.md (the former zone's values). `content/03-lessons/<trail>/zones/`, the `Zone` type, `ZONES`, `getZone` and `modulesOfZone` are gone; the build rejects a `zone` key. The /trail timeline shows one card per module with its units. Zone "boss" lines are dropped. Rank badge steps from 0006 no longer follow zone ends; thresholds are unchanged. Supersedes the "Zones stay as visual grouping" line of 0006.
Alternatives_Rejected: Remove zones from the overview only (user chose the whole site). Keep zones as a hidden data field (dead data with no reader).
