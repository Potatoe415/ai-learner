# STATE

Replace on every update. Max 40 lines. History lives in git and `docs/decisions/`.

Status: All site content comes from Markdown through a 4-stage pipeline (decision 0008, `content/pipeline/`). Trail: path > 8 modules > units, no zones (decision 0010), all units open; home `/` (trail tiles + ghost tile), `/trail`, `/module/[n]`, `/profile`. BACKLOG-UI fully processed: "Case study" unit (was Post-mortem, code names too), module 8 "Personal project" (was Capstone), light site header "AI Academy" (logo + title + profile button only), side menu only inside a trail (`/trail`, `/module/*`), module view close cross top right with "(earned / total points)", optional Lab units (decision 0009).
Focus: Full-course review (`RAW_content/content-rev-gemini.md`) triaged in `content/02-library/ai-integration/_unsorted/content-review-gemini-2026-triage.md` (what it got wrong, what was applied, what was refused to keep the MIT backbone). Applied: dated facts in modules 1, 5, 6, 7, 8 (retired models, LangChain 2022, Klarna 2025 correction, Watson Health sale 2022, s1 fine-tuning, AI Act application dates, embedding inversion, DoNotPay $193,000, hyperscaler capex); all 8 deliverables listed in `trail.md`; M8 KPIs aligned on M6; no deliverable needs a lab output; M1 eligibility gate and new quiz; M8 business case (hard vs soft savings, downside, stop rule); M6 stop rule. Earlier: zones removed everywhere (decision 0010): each `module.md` has its own `color` and `mascot`; side menu is trail > modules > units; `/trail` timeline is one card per module with its units (`components/TrailView.tsx`); the one-view overview (`components/JourneyOverview.tsx`) shows the 8 modules on a path with goal, question for leadership and outcome (`overview.*` in each `module.md`). Earlier: 2026 curriculum audit (`RAW_content/Enterprise Agentic AI Curriculum Audit.docx`, hand-extracted with pandoc) went through stage 2: notes in `content/02-library/ai-integration/` (module-3 protocols, module-4 security standards, module-7 regulation, `_unsorted` triage of what the audit got wrong). Applied to 3.C (MCP 2026-07-28, A2A), 4.C/4.D (OWASP agentic Top 10, NIST IR 8596 and agent initiative, audit-trail scope), 7.C/7.D (EU AI Act calendar and fines, CCPA ADMT), 5.C (fine tier). Facts checked on primary sources; unverified ones stay as open questions in the notes. Petit Path restyle and mascots still await user review.
Level: L2 (decision 0009 logged)

Context:
- Working_On: review fixes done; open questions in the triage note remain
- Relevant_Files: `content/pipeline/README.md`, `content/02-library/ai-integration/`, `content/03-lessons/ai-integration/`, `lib/scoring.ts` (totals, bonus, ranks), `lib/curriculum.ts` (`isOptionalUnit`, `requiredUnitsOf`), `components/SideNav.tsx` (site header), `components/LessonView.tsx`
- Do_Not_Touch: `RAW_content/` (read-only); `lib/generated/` (generated); `lib/progress.tsx` storage key `agent-path:v4` and its v3 migration
- Relevant_Decisions: 0006, 0007, 0008, 0009, 0010

Next:
- Site header: Explore / Resources menus, search (Ctrl K) and Sign in were deferred ("logo and title only for now"); decide contents and how Sign in relates to the profile button.
- Optional units: deliverables now have no-code fallbacks for lab outputs; a full non-code alternative to the Lab is still not decided.
- Review gaps not written yet (triage note): buy SaaS agents vs build (M2), procurement and vendor risk, permission-aware retrieval, day-2 model churn, EU works councils, mid-sized-firm shortcuts; unverified facts (Bing DSA fine, CCPA penalties, Knight Capital loss, JPMorgan Codora claim).
- French labels ("Étude de cas", "Projet personnel") when French UI arrives (decision 0004).
- Feed new raw material: drop it in `RAW_content/`, `npm run content:extract`, then stage 2 notes in `content/02-library/`.
- `docs/PRODUCT.md` and `docs/ARCHITECTURE.md` still describe 11 modules and TS content in places: confirm and apply the 8-module and pipeline update.
- Add tests for `scripts/content/` and for `lib/scoring.ts` (rank reachable with required units only), and a single `check` script.
- Audit open questions (see library notes): HIPAA Privacy final rule of 16 Nov 2026 (hhs.gov 403), CCPA phased deadlines, OWASP AST10, NIST IR 8607, Stanford AI Index and McKinsey 2026 figures. Module 3 lab and deliverable not checked against MCP 2026-07-28.
- `.docx` support in `extract.mjs` via pandoc (installed locally, not a npm dependency): ask before adding.

Open_Questions:
- Automate stages 2 and 3 with the Claude API later (cost, API key)?
- Several trails on the home page: when, and which subject for the ghost tile?
- Hosting and deployment target? French, and with which URL scheme?

Blockers:
- None.
