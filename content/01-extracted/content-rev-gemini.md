---
kind: extracted
source: RAW_content/content-rev-gemini.md
source_hash: 2c8ab3a4d115e0fdbf70e840e796fcf0e0cad2335582cbcfc7359df8e69842ae
body_hash: d97c3b9062c4363426eca71251ec5950a8c277a4e9e5b695d4f067ce9dbf3235
extractor: extract.mjs v1
---
## 1. Verdict

**Overall grade: 6.2 / 10** for a December 2026 executive audience. The architectural instincts (deterministic harnesses, hard vs. soft guardrails, Crawl-Walk-Run gates) are strong, but the course fails its own non-code promise, leaks factual errors on 2025–2026 law and pricing, and leaves a CFO unable to sign off on the final budget.

* **3 most serious problems:** (1) The deliverables chain and non-code path are broken—Modules 1, 5, and 8 deliverables plus 6 of 8 badges require optional Python Labs, while Module 5 scopes the workflow *after* Modules 1–4 have already built and secured it; (2) Major factual and currency errors on EU AI Act enforcement dates, CCPA/CPPA enforcement, retired 2023–2025 models/pricing, and Klarna's omitted 2025 reversal; (3) Severe CFO and enterprise blind spots—fractional time saved is conflated with P&L cash savings, CapEx/OpEx and break-even are asked for in Module 8 without ever being taught, and buying SaaS-native agents, procurement contracts, permission-aware RAG, and EU works councils are absent.
* **3 highest-value changes for the effort:** (1) Add a 15-minute MVA & high-risk triage gate to Module 1 and decouple all deliverables/badges from optional Labs; (2) Fix all legal dates, retired model benchmarks, and primary citations across Modules 1, 4, 5, 7, and 8; (3) Replace Module 8's KPI and Cost sections with standardised Module 6 KPI dimensions and a CFO-grade business case (hard vs. soft savings, CapEx/OpEx, sensitivity, and pilot kill criteria).



---

## 2. Programme-level findings

| # | Severity | Type | Finding | Evidence (file + quote) | Proposed change | Source (if Fact) |
| --- | --- | --- | --- | --- | --- | --- |
| P1 | Critical | Judgement | **Non-code path is broken across badges and deliverables.** Six of eight module badges and three deliverables (M1, M5, M8) depend on outputs produced inside optional Python Labs, contradicting the requirement that the non-code path stand alone. | `module-1/deliverable.md`: `"| Routed mix (from the lab) |"` · `module-5/deliverable.md`: `"A one-page plan for the Minimum Viable Agent you scoped in the lab"` · `module-8/deliverable.md`: `"assembles the deliverables of modules 1 to 7, plus this module's mailroom map."` | Move non-code worksheets (workflow routing estimate, MVA scoring rubric, Mailroom task table) into each module's Deliverable; change every `badge.how` to completing the module Deliverable + Quiz, reserving Labs strictly for bonus points. | — |
| P2 | Critical | Judgement | **Backward deliverables chain (M5 comes too late).** Learners price (M1), architect (M2), integrate (M3), and secure (M4) a candidate workflow *before* assessing organisational maturity, checking EU AI Act high-risk exclusions, and scoping a single-task MVA in Module 5. | `module-5/lab.md`: `"Flag any task that decides on hiring, promotion, credit or customer profiling. Those are high-risk uses and never an MVA."` · `module-5/deliverable.md`: `"It reuses your candidate workflow and costs (module 1)... and security memo (module 4)."` | Keep the MIT 8-module backbone (breaking it invalidates MIT syllabus mapping and assignment numbering), but insert a 1-page "Quick Triage Gate" at the start of Module 1's Deliverable (low-risk check + single-task check) so learners do not waste Modules 1–4 on an ineligible process. | — |
| P3 | Critical | Judgement | **Board-readiness gap on hard finance (CFO blind spot).** Module 8 demands CapEx vs. OpEx and a break-even point that no earlier module teaches, while Module 5 equates fractional saved hours with cash labour savings. A CFO will reject this plan on sight. | `module-8/deliverable.md`: `"| Line | One-off (capex) | Monthly (opex) | Notes |"` / `"- Break-even point:"` · `module-5/lab.md`: `"Ceiling: about {saved:.0f} hours, or {saved * HOURLY_COST:,.0f} in labour, a month if fully automated."` | Teach hard P&L savings (headcount attrition, BPO reduction, revenue lift) vs. soft capacity reallocation, basic CapEx vs. OpEx treatment (custom build vs. API OpEx), FinOps spend caps, and downside sensitivity in M1/M6/M8; add pilot kill criteria to M6/M8. | — |
| P4 | Critical | Fact | **Systemic lack of authoritative primary sources and outdated 2023–2024 anchors.** None of the eight `concept.md` files include a Sources section; case studies rely on Medium blogs, GBHackers, GeeksforGeeks, and vendor PR instead of SEC orders, NVD/Wiz, FTC orders, and peer-reviewed papers. | `module-3/case-study.md`: `"Ponomarev, A. (2023, October 26). Deploy gone wrong: The Knight Capital story. Medium."` · `module-2/case-study.md`: `"GBHackers. (2024, June 26)"` / `"Hostinger. (2025, May 8)"` | Add a concise `## Sources` block to every `concept.md`; replace secondary blogs and vendor marketing posts with primary sources (SEC, FTC, NIST, EU Official Journal, NVD, academic papers) and date every statistic. | SEC Release No. 70694 (16 Oct 2013); NVD CVE-2024-37032 (June 2024); FTC DoNotPay Order (25 Sept 2024). |
| P5 | Critical | Judgement | **Broken internal handoffs across deliverables.** Four explicit disconnects: (a) `trail.md` lists only 3 deliverables despite promising 1 per module; (b) M6's 4D KPIs do not match M8's KPI dimension names; (c) M8 Section 2 asks for orchestration patterns only taught in M8; (d) M3 asks for KPIs before M6. | `trail.md`: `"Each module asks one question... and leaves you with one document."` (table lists only M4, M6, M8) · `module-6/deliverable.md`: `"Technical / Operational / Financial / Adoption and trust"` vs `module-8/deliverable.md`: `"Effectiveness / Efficiency / Learning and adaptation / Human adoption"` | List all 8 deliverables in `trail.md`; standardise on ONE 4D KPI taxonomy across M6 and M8; move Supervisor/Blackboard orchestration from M8 to M2; replace M3 Section 6 KPIs with a lightweight "Success hypothesis (finalised in M6)". | — |
| P6 | Major | Judgement | **2026 Enterprise blind spots: Buying SaaS agents, Procurement, Data ACLs, Day-2 Ops, and EU Works Councils.** The course assumes custom Python/Kubernetes builds with a Center of Excellence, ignoring mid-sized firms buying vendor-bundled agents (Agentforce, Copilot Studio, ServiceNow), contract terms (IP indemnity, model deprecation SLAs, cyber insurance), document-level RAG permission leaks, and EU co-determination law. | `module-2/concept.md`: `"LangChain / LangGraph... CrewAI... Microsoft AutoGen... Ollama / vLLM... n8n"` (zero SaaS-native agent platforms evaluated) · `module-5/concept.md`: `"overseen by a Center of Excellence that tracks ROI against KPIs."` | Add a "Buy/Configure vs. Build" comparison row in M2; a 1-page Procurement & Vendor Risk checklist in M2/M7; a permission-aware RAG / SharePoint ACL warning in M3/M4; Day-2 model-churn ownership in M6; and EU works-council / Art. 4 AI literacy rules in M7/M8. | EU AI Act, Reg. (EU) 2024/1689, Art. 4 (in force 2 Feb 2025). |
| P7 | Major | Judgement | **Redundant, fragmented coverage of Guardrails (M2/M3/M4/M7) and Audit Trails (M3/M4/M6/M7).** Learners re-specify kill switches, logs, and hard checks in four separate deliverables with overlapping schemas, causing fatigue without clarifying ownership. | `module-3/deliverable.md`: `"Monitoring and logging (what is logged for every action)"` · `module-4/deliverable.md`: `"## 8. Audit trail"` · `module-6/deliverable.md`: `"## 5. Telemetry"` · `module-7/deliverable.md`: `"## 8. Audit trail"` | Assign one canonical owner per control: M2 owns runtime harness/schemas, M3 owns tool limits/kill switch, M4 owns security threats/NIST response, M6 owns performance telemetry/KPIs, M7 owns legal/regulatory evidence. Cross-reference instead of re-writing. | — |
| P8 | Major | Judgement | **US-enterprise skew despite EU regulatory mentions.** Case studies are overwhelmingly US/Anglo-centric (Klarna is the sole EU firm; Samsung is Korea; 2018–2024 US examples dominate), and organisational assumptions (CoE, Kubernetes, red teams) fit Fortune 500 firms, not 200–2,000-person mid-market companies. | `module-2/concept.md`: `"NTT DATA describes agent services spread over AWS, Azure and Google Cloud, with Kubernetes containers"` · `module-7/concept.md`: `"HIPAA (US federal, 1996)"` / `"CCPA (California, 2018)"` | Add a "Mid-sized firm (<500 staff) shortcut" callout in M2, M4, and M7 (SaaS-native tools, managed gateways, off-the-shelf guardrails) and add EU workplace/works-council constraints alongside US employment rules. | — |
| P9 | Minor | Judgement | **Inconsistent Lab numbering and executive tone friction.** Labs are numbered "Lab 1" (M1), unnumbered (M2, M4, M5, M6, M8), "Lab 2" (M3), and "Labs 3 and 4" (M7). Mascot chat bubbles occasionally sound juvenile for C-suite learners. | `module-1/module.md`: `"(Lab 1)"` · `module-3/module.md`: `"(Lab 2)"` · `module-7/module.md`: `"(Labs 3 and 4)"` · `module-3/concept.md`: `"Grab a cable. Let's plug some agents in!"` | Number labs cleanly as `Lab 1` through `Lab 8` (matching module numbers) or drop lab numbers entirely; dial back mascot bubbles from playful directives to crisp executive signposts. | —

 |

---

## 3. Module-by-module review

### Module 1 — Foundations & the token meter

The loop framing (Perceive → Reason → Act → Reflect) and "hidden costs" section are sharp, and the single most important takeaway—that token bills are a fraction of total agent cost—comes through clearly. However, the module is sabotaged by 2023–2025 retired models and prices, an outdated Klarna case study missing its 2025 reversal, an internal contradiction on LangChain's release date, and a Concept quiz that literally copies the reading's worked example verbatim.

**Rewritten leadership question:** *"Does this workflow actually need an agent (not a chatbot or script), and what is the true unit cost per resolved task?"* (The current question asks *"Which workflow would pay back first?"*, which Module 1 never teaches—it neither compares multiple workflows nor calculates ROI/payback.)

| # | Severity | Type | Finding | Evidence (file + quote) | Proposed change | Source (if Fact) |
| --- | --- | --- | --- | --- | --- | --- |
| 1.1 | Critical | Fact | **Retired models and 2023 token prices presented as reference points in Dec 2026.** GPT-4.5 was deprecated/retired in the OpenAI API in July 2025; Gemini 1.5 Flash was retired in 2025; the worked example ($0.03/$0.06 per 1K) is March 2023 GPT-4 pricing—10×–100× off 2026 rates. | `module-1/concept.md`: `"The course quotes GPT-4.5 at $150 per million output tokens"` / `"at $0.03 per 1,000 input tokens and $0.06 per 1,000 output tokens"` / `"Gemini 1.5 Flash"` | Update all worked examples, tiering tables, and `cost_router.py` to current late-2026 model tiers using consistent **$/1M tokens** units throughout. | OpenAI API Deprecations documentation (GPT-4.5-preview shutdown, July 2025); Google Cloud Vertex AI / Gemini API model lifecycle docs (Gemini 1.5 retirement, 2025). |
| 1.2 | Critical | Fact | **Klarna case study omits its May 2025 partial reversal.** Presenting Klarna's Feb 2024 press release as an unqualified benchmark in Dec 2026 misleads executives; Klarna's CEO publicly admitted over-automating hurt service quality and resumed hiring human agents in 2025. | `module-1/case-study.md`: `"The deployment is expected to add about $40 million a year to operating profit. That is a forecast, not a measured saving."` (timeline stops in 2024) | Add a "2025 · Correction" timeline entry noting Klarna's quality pullback and human rehiring; turn it into a lesson on balancing deflection with quality. (See Rewrite 5.) | Klarna Press Release (27 Feb 2024); Bloomberg interview with CEO Sebastian Siemiatkowski (May 2025). |
| 1.3 | Critical | Judgement | **Concept quiz duplicates the reading's worked example verbatim.** Learners do not need to compute anything; the exact numbers (500 in, 1,000 out, $0.03/$0.06, 10,000/day → $22,500) appear two sections earlier. | `module-1/concept.md`: `"Worked example: a 500-token prompt and a 1,000-token reply, at $0.03 per 1,000 input tokens... $22,500 a month"` vs `:::check` `"Each call sends 500 input tokens... What is the bill for a 30-day month?"` | Replace with a scenario testing model routing + tool-definition tax + human-escalation cost using fresh numbers. (See Rewrite 2.) | — |
| 1.4 | Major | Fact | **Internal contradiction on LangChain's release date, and AI history stops in 2023.** Module 1 dates LangChain to 2023 while Module 2 dates it to late 2022; the milestone table omits 2024–2026 (reasoning models, MCP/A2A, coding agents). | `module-1/history.md`: `"| 2023 | LangChain is released as an open-source framework"` vs `module-2/concept.md`: `"| LangChain | Harrison Chase, late 2022 |"` | Correct LangChain to October 2022 and add 2024–2026 milestones (tool-use/MCP standardisation, reasoning models, autonomous coding/enterprise agents). | LangChain initial GitHub commit/release (October 2022). |
| 1.5 | Major | Fact | **Unsourced productivity, overrun, and change-management statistics in Concept.** Headline numbers (15–30% productivity, 200–500% budget overruns, 20%/80% tech-vs-change, Octopus Energy, Amarra) have no primary citations. | `module-1/concept.md`: `"average productivity gains of 15% to 30%"` / `"often overrun by 200% to 500%"` / `"Technology is only about 20% of adoption"` | Cite Brynjolfsson, Li & Raymond (*QJE*, 2025 / NBER WP 31161, 2023: ~14–15% average gain) for customer service; label 200–500% and 20/80 explicitly as practitioner rules of thumb, not measured studies. | Brynjolfsson, E., Li, D., & Raymond, L. (2025), *Quarterly Journal of Economics* (NBER WP 31161, Apr 2023). Overrun/20-80 stats: Unverified. |
| 1.6 | Major | Judgement | **Deliverable and Badge violate the non-code path.** Section 5 requires a routed mix from Lab 1, and `badge.how` requires Lab 1; Section 4 asks non-technical CFOs for "Tokenizer used". | `module-1/deliverable.md`: `"| Routed mix (from the lab) |"` / `"- Tokenizer used:"` · `module-1/module.md`: `"badge.how: Route prompts between a small model and a frontier model (Lab 1)."` | Remove Lab dependency (let non-code learners assume an 80/20 split in a table); replace "Tokenizer used" with "Estimated words × 1.33 ≈ tokens". | — |
| 1.7 | Minor | Judgement | **History quiz tests trivial fact recall.** Asking which 2017 paper introduced self-attention adds no executive judgment value; distractors (Deep Blue, ELIZA) are obviously implausible. | `module-1/history.md`: `"Which milestone introduced self-attention, the mechanism behind large-scale language models such as GPT?"` | Replace with a scenario distinguishing a deterministic rule-bot, a RAG chatbot, and an agentic loop on a real business workflow. | —

 |

---

### Module 2 — Platforms & the harness

The "Wizard vs. Robot" distinction and deterministic harness framing are the strongest conceptual contributions in the course. However, the title/subtitle use unexplained developer slang ("vibe coding", "harness"), the Concept completely fails to answer its own "Build, buy, or rent" question by ignoring SaaS-native enterprise agents, and the Lab asks executives to build a static HTML webpage instead of an agent harness.

**Rewritten leadership question:** *"Should we turn on a vendor's built-in agent, configure a workflow platform, or build custom—and how do we avoid lock-in and prototype fragility?"* (The current question asks *"Build, buy or rent, and what would lock us in?"*, which the Concept fails to answer because "buy" SaaS agents and lock-in mechanics are missing.)

| # | Severity | Type | Finding | Evidence (file + quote) | Proposed change | Source (if Fact) |
| --- | --- | --- | --- | --- | --- | --- |
| 2.1 | Critical | Judgement | **Concept does not teach "Buy" (SaaS-native enterprise agents) or vendor lock-in.** It compares open-source developer frameworks (LangChain, CrewAI, AutoGen, Ollama, n8n), ignoring Salesforce Agentforce, Microsoft Copilot Studio, ServiceNow, and Workday—how most enterprises actually buy agents in 2026. | `module-2/module.md`: `"overview.ask: Build, buy or rent, and what would lock us in?"` · `module-2/concept.md`: `"| Family | Pattern |"` (lists only LangChain, CrewAI, AutoGen, Ollama/vLLM, n8n/Flowise/Make) | Add a "Buy: SaaS-native agents" row to the comparison table plus a dedicated 1-paragraph lock-in checklist (proprietary prompt/eval formats, data egress, workflow portability, model switching). | — |
| 2.2 | Critical | Judgement | **Lab is disconnected from AI agents and the candidate workflow.** Vibe-coding a static HTML landing page and writing an `HTMLParser` script teaches web QA, not wrapping an LLM agent's tool calls or structured outputs in a harness. | `module-2/lab.md`: `"Follow the vibe-coding pattern from idea to mockup to working HTML, then wrap the result in deterministic checks"` | Replace with a 40-minute lab where learners take a vibe-coded JSON/email-triage agent output and wrap it in schema checks, amount bounds, and a 5-case edge-case regression test tied to their Module 1 workflow. | — |
| 2.3 | Major | Fact | **Ollama case study cites secondary blogs, gets the timeline emphasis wrong, and omits the actual root cause.** CVE-2024-37032 ("Probllama") was a path-traversal RCE disclosed by Wiz Research and patched in v0.1.34 (May 2024) because Ollama lacked built-in authentication when bound to public networks. | `module-2/case-study.md`: `"| June 26, 2024 | date of the GBHackers report on the flaw |"` / `"Hostinger. (2025, May 8)"` | Cite NVD (CVE-2024-37032) and Wiz Research (June 2024); state the May 2024 patch (v0.1.34) and explain the real architectural lesson: never expose unauthenticated inference APIs outside localhost/private VPCs. | NVD CVE-2024-37032 (June 2024); Wiz Research "Probllama" disclosure (23 June 2024); Ollama v0.1.34 release notes (May 2024). |
| 2.4 | Major | Fact | **Outdated model names, misnamed product, and unsourced vendor/analyst claims.** Ollama is paired with 2023 "Llama 2"; Anthropic's CLI is misnamed "Claude Code Pro"; Gartner's 2028 forecast and NTT DATA's 40%/60% claims are unsourced. | `module-2/concept.md`: `"Runs open models (Llama 2, Mistral, Gemma)"` / `"Claude Code Pro"` / `"NTT DATA... reports 40 % lower operating costs"` | Update to Llama 3.3/4, Qwen 2.5/3, Gemma 2/3, Mistral; fix to "Claude Code"; cite Gartner (Oct 2024) for the 33%-by-2028 forecast; flag NTT DATA figures as unverified vendor claims or cut them. | Gartner, *Top Strategic Technology Trends for 2025* (21 Oct 2024); Anthropic Claude Code docs (2025–2026). NTT DATA figures: Unverified. |
| 2.5 | Major | Judgement | **Academic 1995 taxonomy wastes space in Concept and Deliverable.** Listing reflex/model-based/goal-based/utility-based/learning agents and "auction" conflict rules adds zero value for 2026 LLM architectures and is never used in Modules 3–8. | `module-2/concept.md`: `"Conflict rule | Negotiation, or a predefined protocol | Auction: cars bid for right of way"` · `module-2/deliverable.md`: `"its type (reflex, model-based, goal-based, utility-based, learning)"` | Replace this academic taxonomy with practical 2026 LLM orchestration patterns (single agent with tools, deterministic workflow graph, supervisor/worker, shared-state blackboard—moved here from Module 8). | — |
| 2.6 | Minor | Judgement | **Title and subtitle rely on unexplained developer jargon.** "Harness" and "vibe coding" are opaque to a non-technical CFO scanning the syllabus. | `module-2/module.md`: `"title: Platforms & the harness"` / `"sub: From vibe coding to engineering"` | Retitle subtitle to *"From quick prototypes to reliable, governed software"* and define "harness" and "vibe coding" in sentence 1 of `module.md` / `concept.md`. | —

 |

---

### Module 3 — The universal plug

The core thesis—legacy systems fail at machine speed and write tools need ceilings plus out-of-band kill switches—is spot-on for 2026 practitioners. However, the reading is bloated by two off-topic detours (IoT actuators and fine-tuning LLMs for customer-service tone), relies on unsourced/unverified 2026 protocol details and a 2012 non-AI case study cited from Medium, and reduces its Concept quiz to `4 × 6 = 24` multiplication.

**Rewritten leadership question:** *"Can our legacy systems handle agent-speed traffic safely, who controls permissions, and who holds the kill switch?"* (Adds permissions/access governance—the #1 enterprise MCP blocker—to the current question.)

| # | Severity | Type | Finding | Evidence (file + quote) | Proposed change | Source (if Fact) |
| --- | --- | --- | --- | --- | --- | --- |
| 3.1 | Critical | Fact | **Unsourced and unverified 2026 MCP/A2A specification claims.** The text asserts a `2026-07-28` stateless MCP spec and April 2026 A2A signatory counts with zero links or citations to official specifications. | `module-3/concept.md`: `"The 2026-07-28 version of the specification made the core stateless: no opening handshake, no session ID"` / `"By April 2026 more than 150 organisations backed it"` | Verify every date, version number, and transport detail directly against the official Linux Foundation MCP and A2A specifications and add primary spec URLs + release dates. | Linux Foundation / Model Context Protocol spec & A2A project docs (exact `2026-07-28` stateless change & Apr 2026 count: Unverified). |
| 3.2 | Major | Fact | **Knight Capital (2012) case study cites Medium, understates the loss, and simplifies the root cause.** The SEC order documents a >$460M pre-tax loss caused by an engineer failing to deploy new code to 1 of 8 servers, leaving dead "Power Peg" code active under a repurposed flag. | `module-3/case-study.md`: `"≈ $440M | lost"` / `"Ponomarev, A. (2023, October 26). Deploy gone wrong: The Knight Capital story. Medium."` | Cite SEC Release No. 70694 (16 Oct 2013) directly (noting >$460M pre-tax loss and the 1-of-8 server deploy error)—or better, pair/replace with a 2025–2026 AI agent tool-execution incident (e.g., an agent ignoring a code freeze to drop a production DB). | U.S. SEC Order, *In the Matter of Knight Capital Americas LLC*, Release No. 70694 (16 Oct 2013). |
| 3.3 | Major | Judgement | **Outdated engineering advice on fine-tuning for tone, plus off-topic IoT detour.** Teaching SFT/RLHF/DPO/PEFT to make support bots empathetic is obsolete in 2026 (prompting + evals handle tone); IoT/MQTT/CoAP never reappears in the Deliverable or Module 8. | `module-3/concept.md`: `"Fine-tuning... What it buys for tone | RLHF... DPO... PEFT"` / `"In factories, stores and hospitals, agents also read sensors and drive machines."` | Cut the RLHF/DPO/PEFT tone table (keep a 3-line callout on prompt-based tone + escalation) and move IoT to an optional sidebar; use the saved space for **permission-aware RAG / document ACLs** and **idempotency for retried writes**. | — |
| 3.4 | Major | Judgement | **Concept quiz tests elementary multiplication (`4 × 6 = 24`), not executive judgment.** Also formatted as an outlier standalone file (`concept-quiz.md`), unlike all other modules. | `module-3/concept-quiz.md`: `"Your company deploys 4 agents and relies on 6 tools. Without a shared standard, how many custom integrations do you need to build?"` | Merge into `concept.md` as a `:::check` block and test a real architectural choice (e.g., why OAuth user-delegated tokens beat a shared admin service account on an MCP server). | — |
| 3.5 | Major | Judgement | **Deliverable asks for KPIs before Module 6 and has a Lab idempotency gap.** Deliverable Section 6 asks for full KPI tables three modules early; Lab `issue_refund` lacks idempotency/per-order caps (can refund >$80 on an $80 order over multiple hours) despite Deliverable Section 4 asking how retries prevent double-writes. | `module-3/deliverable.md`: `"## 6. What success looks like | KPI | Baseline today"` · `module-3/lab.md`: `"def issue_refund(order_id: str, amount: float) -> str:"` (no `idempotency_key` or cumulative order check) | Convert Deliverable Section 6 into a 2-line "Expected operational outcome" feeding M6; add an `idempotency_key` parameter and cumulative per-order refund cap to `server.py`. | — |
| 3.6 | Minor | Fact | **Unsourced Optus outage, UW résumé bias study, and carmaker $2.3M ROI claim.** All three statistics appear without citations in `concept.md`. | `module-3/concept.md`: `"A 2024 University of Washington study found résumé-screening models favoured white-associated names 85% of the time."` / `"about $2.3 million saved a year"` | Cite Wilson & Caliskan (AAAI/ACM AIES, Oct 2024) and ACMA Optus Outage Review (2024); cut or verify the anonymous carmaker claim. | Wilson, K. & Caliskan, A. (2024), *Gender, Race, and Intersectional Bias in Resume Screening via Language Model Retrieval*, AIES 2024; ACMA (2024). Carmaker claim: Unverified. |

---

### Module 4 — Threats & NIST

Mapping agentic threats onto NIST CSF 2.0 and the December 2025 OWASP Top 10 for Agentic Applications (ASI01–ASI10) is timely and immediately useful to CISOs and CIOs, and `injection_hunter.py` + `tool_gate.py` is the single best Lab in the entire course. However, the reading leans heavily on generic 2015 macro-phishing training, pushes an unverified private-Ethereum blockchain claim for audit logs, and uses a human video-call deepfake scam as its sole case study rather than an agentic prompt-injection attack.

**Rewritten leadership question:** *"How could an attacker hijack our agent—or the agent fail on its own—and which controls must we fund before launch?"* (Current question covers only attackers, omitting the module's large section on hallucinations/bias and budget prioritisation.)

| # | Severity | Type | Finding | Evidence (file + quote) | Proposed change | Source (if Fact) |
| --- | --- | --- | --- | --- | --- | --- |
| 4.1 | Critical | Fact | **Unverified JPMorgan Ethereum claim cited to a non-authoritative source, plus blockchain hype for audit trails.** Recommending private Ethereum chains and smart contracts for agent logs in 2026 is impractical for 99% of firms; "Codora, 2025" is not a primary source. | `module-4/concept.md`: `"JPMorgan Chase is reported to register trading models by hash on a private Ethereum chain... $15 million in yearly compliance savings (Codora, 2025)."` | Delete the Codora/Ethereum claim; teach enterprise-standard immutable logging (WORM cloud storage such as S3 Object Lock / Azure Immutable Blob, hash-chained SIEM logs, and OpenTelemetry traces). | Unverified (no primary JPMorgan Chase filing or engineering publication corroborates this claim). |
| 4.2 | Major | Fact | **Unsourced and partially unverified 2025–2026 standards and legal cases.** OWASP Agentic Top 10, NIST IR 8596, NIST AI Agent Standards Initiative (Feb 2026), Deloitte survey, clinical 8–20% hallucination rate, Whisper 1–8%, Air Canada, iTutorGroup, and SafeRent all lack citations in `concept.md`. | `module-4/concept.md`: `"Its Cyber AI Profile (NIST IR 8596, a preliminary draft from December 2025)"` / `"Whisper transcription | Invents text in about 1% to 8% of transcripts, nearly 40% of it harmful"` | Add primary sources for OWASP (Dec 2025), *Moffatt v. Air Canada* (2024 BCCRT 149; total award CAD $812.02), Koenecke et al. (ACM FAccT 2024, noting hallucinations concentrated in silent pauses), *EEOC v. iTutorGroup* (2023), and *SafeRent* (2024); verify and link NIST IR 8596 and Feb 2026 initiative directly to `nist.gov`. | OWASP GenAI Security Project (Dec 2025); *Moffatt v. Air Canada*, 2024 BCCRT 149 (14 Feb 2024); Koenecke et al., ACM FAccT (June 2024); EEOC (Sept 2023). NIST IR 8596 / Feb 2026 initiative / 8–20% clinical stat: Unverified. |
| 4.3 | Major | Fact / Judgement | **Hong Kong deepfake case study omits the firm's name (Arup) and is not an AI-agent incident.** Arup publicly confirmed it was the victim in May 2024. Moreover, social-engineering a human clerk via video does not illustrate prompt injection or tool hijacking—the module's core agent risk. | `module-4/case-study.md`: `"In early 2024 a finance employee in the Hong Kong office of a multinational firm received a message"` (cites only Feb 2024 Guardian piece) | Name Arup (CNN / FT, May 2024) if kept as a sidebar, and make the primary case study a real **zero-click / indirect prompt-injection agent incident** (e.g., EchoLeak CVE-2025-32711 in Microsoft 365 Copilot, June 2025). | Arup public confirmation (May 2024); Microsoft Security Response Center / NVD CVE-2025-32711 (June 2025). |
| 4.4 | Major | Judgement | **Fictional Excel-macro phishing story wastes space on generic cybersecurity.** Walking through "Lisa Mendez enabling Excel macros" and the 7-phase 2011 Cyber Kill Chain duplicates basic IT awareness training before addressing agents. | `module-4/concept.md`: `"Picture Lisa Mendez, HR manager at Midpoint Financial... She enables macros to see the full sheet, and a remote access trojan (RAT) installs itself."` | Cut Lisa Mendez entirely; map the kill chain directly onto an **agentic indirect prompt-injection attack** (poisoned vendor PDF → tool misuse → data exfiltration). | — |
| 4.5 | Minor | Judgement | **Deliverable length contradicts its own brief.** It asks for a "250 to 500 words" leadership memo, then prescribes 11 dense sections including a 13-row survey, 9-row risk table, 6-row CSF plan, stakeholder matrix, incident procedure, and audit spec. | `module-4/deliverable.md`: `"A short memo to leadership (250 to 500 words, plus the tables)"` (followed by Sections 0 through 10) | Split cleanly into a **1-page executive Security Memo** (Sections 1, 5, 9) and an **Appendix: Working Risk & Survey Sheet** (Sections 0, 2–4, 6–8) so executives actually read it. | —

 |

---

### Module 5 — Agents at work

The Minimum Viable Agent (MVA) discipline and override-rate health metric (>20% = stop and fix data/scope) are gold for practitioners. Yet Module 5 sits in an awkward sequencing trap (scoping the MVA *after* Modules 1–4 designed it), confuses learners with three overlapping maturity frameworks, commits three serious factual misrepresentations (especially "$50 to train reasoning models"), and relies on a 2023 consumer-chatbot case study.

**Rewritten leadership question:** *"Given our real maturity stage, which narrow, low-risk bottleneck should our first Minimum Viable Agent solve—and how do we know when it's ready to scale?"* (Tightens the current question to anchor scope and maturity together.)

| # | Severity | Type | Finding | Evidence (file + quote) | Proposed change | Source (if Fact) |
| --- | --- | --- | --- | --- | --- | --- |
| 5.1 | Critical | Fact | **Misleading claim that reasoning models were "trained" for $50–$450.** Those 2025 academic results (s1, Sky-T1) *fine-tuned/distilled* existing open-weights 32B models (whose pre-training cost millions) using frontier outputs—not trained from scratch. This badly misleads CFOs on build costs. | `module-5/concept.md`: `"researchers trained reasoning models for about 450 USD, or under 50 USD of cloud credits"` | Rewrite accurately: *"researchers fine-tuned existing open-weights models into reasoning specialists for $50–$450 in cloud compute by distilling outputs from frontier models—showing adaptation is cheap even when pre-training is not."* | Muennighoff et al., *s1: Simple test-time scaling* (arXiv:2501.19393, Jan 2025); NovaSky / UC Berkeley Sky-T1 release (Jan 2025). |
| 5.2 | Critical | Judgement | **CFO financial trap in `mva_scorer.py` + non-code path broken.** Treating fractional minutes saved × loaded hourly rate as "monthly labour value" ignores cash conversion; `deliverable.md` explicitly requires Lab scores and Lab scoping. | `module-5/lab.md`: `"Ceiling: about {saved:.0f} hours, or {saved * HOURLY_COST:,.0f} in labour, a month if fully automated."` · `module-5/deliverable.md`: `"The one task it takes on (score from the lab, and the runner-up):"` | Relabel output as *"Gross capacity freed (not P&L cash savings until headcount, contractor spend, or revenue changes)"* and add a plain Markdown scoring table inside `deliverable.md` so non-code learners do not need Python. | — |
| 5.3 | Major | Fact | **Misstated EU DSA action against Microsoft and omitted caveat on Microsoft MAI-DxO.** The May 2024 EU action was a procedural DSA Request for Information warning of up to 1% turnover fines for *non-response*, not a $2B content fine. In MAI-DxO, doctors were barred from using search, textbooks, or colleagues. | `module-5/concept.md`: `"early in 2024 the EU threatened Microsoft with fines over 2 billion USD over content generated by its search engine."` / `"MAI-DxO... solved 85.5 % of hard cases against about 20 % for doctors"` | State the DSA RFI accurately (May 2024) and add the MAI-DxO benchmark constraint ("when doctors worked without search, references, or peers") with primary citations. | European Commission Press Release IP/24/2682 (17 May 2024); Nori et al., Microsoft AI, *Sequential Diagnosis with Language Models* (June 2025). |
| 5.4 | Major | Judgement | **Three overlapping maturity models in two consecutive sections.** The concept stacks a 5-move maturity cycle, Crawl-Walk-Run, and a 5-stage maturity ladder without clarifying how they map to each other, and M5's 30/60/90-day plan is never reused in M8. | `module-5/concept.md`: `"The maturity cycle: five moves, in order"` / `"Crawl... Walk... Run"` / `"Stage 1 · Ad-hoc... Stage 5 · Adaptive reinvention"` | Keep **one** diagnostic ladder (Stages 1–5) here and leave Crawl-Walk-Run exclusively to Module 6's rollout phase; map M5's 30/60/90-day milestones directly into M6's Crawl-Walk-Run table so nothing is orphaned. | — |
| 5.5 | Major | Judgement | **Samsung (2023) case study is dated and teaches chatbot DLP, not agent scoping.** Staff pasting code into ChatGPT in April 2023 is 3.5 years old and illustrates consumer shadow-AI leakage, not scoping a functional Minimum Viable Agent. | `module-5/case-study.md`: `"In 2023, Samsung staff uploaded confidential source code to a consumer generative AI tool."` | Keep Samsung as a 2-sentence Shadow AI callout and replace the full case study with a 2025–2026 functional agent MVA deployment (e.g., comparing an over-scoped multi-department stall against a tightly scoped single-bottleneck rollout). | — |
| 5.6 | Minor | Fact | **Unsourced vendor/analyst function metrics and BPO market figures.** Figures for HR (70%), Finance (12%/22%), IT (80% Gartner), and BPO ($300B → $500B) lack primary citations. | `module-5/concept.md`: `"up to 70 % fewer manual HR tasks, a 12 % cut in financial processing time... Gartner's up to 80 %"` / `"over 300 billion USD, projected to pass 500 billion by 2030"` | Cite primary analyst reports with dates or replace unverifiable point percentages with qualitative patterns. | Unverified (no primary citations provided in text). |

---

### Module 6 — From pilot to practice

This module hits the real pain of 2025–2026 agent deployments: pilot purgatory, step-level decomposition, knowing when to replace an LLM step with plain code, and telemetry-driven stage gates. However, it contains a factual error on IBM Watson Health's end date, uses stale 2023–2025 tense, breaks the KPI taxonomy handoff to Module 8, and omits explicit **kill criteria** for stopping a failing pilot.

**Rewritten leadership question:** *"Which four sets of numbers prove our agent is ready to move from Crawl to Walk to Run—or tell us to pull the plug?"* (Adds explicit go/hold/kill decision authority to the current question.)

| # | Severity | Type | Finding | Evidence (file + quote) | Proposed change | Source (if Fact) |
| --- | --- | --- | --- | --- | --- | --- |
| 6.1 | Critical | Judgement | **KPI taxonomy mismatch breaks the Module 6 → Module 8 handoff.** Module 6 builds the scorecard on *Technical / Operational / Financial / Adoption and trust*, while Module 8 asks for *Effectiveness / Efficiency / Learning and adaptation / Human adoption*. | `module-6/deliverable.md`: `"| Technical |"` / `"| Operational |"` / `"| Financial |"` / `"| Adoption and trust |"` vs `module-8/deliverable.md`: `"| Effectiveness |"` / `"| Efficiency |"` / `"| Learning and adaptation |"` / `"| Human adoption |"` | Standardise on Module 6's 4D labels (*Technical, Operational, Financial, Adoption & Trust*) across both `module-6/deliverable.md` and `module-8/deliverable.md`, and remove the confusing "other cuts appear in the course" apology in `module-6/concept.md`. | — |
| 6.2 | Major | Fact | **Factual error on IBM Watson Health ("shut down in 2021") and stale non-agentic case.** IBM announced the sale of Watson Health's assets to Francisco Partners (becoming Merative) in January 2022 (closed June 2022). Relying on a 2017 STAT report for a 2026 pilot-to-production module feels dated. | `module-6/case-study.md`: `"The project lost its credibility and was shut down in 2021."` / `"Ross, C., & Swetlitz, I. (2017, September 5)"` | Correct to "IBM sold Watson Health's assets to Francisco Partners in 2022 (rebranded Merative)"—or replace with a 2025–2026 agentic pilot-to-production failure/success with verifiable metrics. | IBM Newsroom / Francisco Partners Press Release (21 Jan 2022; deal closed June 2022). |
| 6.3 | Major | Fact | **Outdated tense and unsourced pilot-failure, change-management, and labour stats.** "Expected to rise between 2023 and 2025" is past tense in Dec 2026; 70–90% failure, 4/33 prototypes, the 70% change-failure myth, 74% Indian workers, and 40% global roles lack citations. | `module-6/concept.md`: `"(IBM expected AI compute cost to rise 89 % between 2023 and 2025)"` / `"Up to 70 % of change programmes are reported to fail"` / `"74 % of Indian workers"` | Update IBM compute reference or drop it; cite IMF (Jan 2024) for the 40% global AI *exposure* figure (clarifying half is complementary); cut the debunked 70% change myth and unsourced India-only stat; cite Gartner (2024) / RAND (2024) for pilot failure rates. | IMF Staff Discussion Note SDN/2024/001 (14 Jan 2024); Hughes, M. (2011), *Journal of Change Management* (debunking 70% myth); RAND (Aug 2024). 4/33 & 74% India stats: Unverified. |
| 6.4 | Major | Judgement | **Deliverable lacks pilot kill criteria and Day-2 maintenance ownership.** The scorecard defines Crawl → Walk → Run exit gates and fallback triggers, but never asks a CFO's mandatory question: *after how many weeks of failing gates do we cancel the project and stop the burn?* | `module-6/deliverable.md`: `"| Stage | Dates | What the agent may do | Human role | Exit criteria (numbers) | Fall-back trigger |"` | Add a `Kill / Sunset criteria` line to Section 6 (e.g., "If Crawl override rate remains >20% after 60 days or cost per resolved exceeds baseline by >25%, terminate") and assign a Day-2 model-upgrade owner. | — |
| 6.5 | Minor | Judgement | **Lab unit mismatch and unused cached-token logic.** `stage_gate.py` prices tokens per 1,000 (breaking M1's per-1M convention), and `make_log.py` generates `"cached"` tokens that `step_cost()` completely ignores. | `module-6/lab.md`: `"PRICE_PER_1K = {\"small-model\": (0.0005, 0.002)...}"` / `"\"cached\": random.randint(0, 300)"` (unused in `step_cost`) | Convert `stage_gate.py` to `PRICE_PER_1M` and apply a 50–75% discount to `s["tokens"]["cached"]` in `step_cost()` to reinforce Module 1's caching lesson. | — |
| 6.6 | Minor | Judgement | **Voice agents section is misplaced and Amazon hiring tool is spoiled early.** Voice pipelines were already taught in M1 and M3; mentioning Amazon's scrapped hiring tool in M6 steals the punchline of M8's case study. | `module-6/concept.md`: `"## Voice agents: a pilot that passed, a launch that failed"` / `"Amazon scrapped an internal hiring tool after it learned from past CVs to prefer men."` | Reframe Maple Heights purely as a "Sandbox vs. Production Failure" case (not a generic voice-agent primer) and remove the Amazon hiring spoiler from M6. | —

 |

---

### Module 7 — Guardrails, governance & evals

The hard-vs.-soft guardrail matrix, "2 pm regulator test", and golden-dataset CI/CD evaluation discipline are essential executive concepts. Unfortunately, this is the most factually damaged module in the course: it states wrong EU AI Act enforcement dates, omits the California Privacy Protection Agency (CPPA), uses outdated HIPAA/CCPA penalty figures, gives legally risky advice on GDPR vector erasure, and pins an obsolete 2024/2025 Python/RAGAS stack in its Lab.

*(Leadership question in `module-7/module.md` — `"Which laws apply, and is every 'never' blocked in code?"` — is strong and clear; keep it, optionally appending `"and can we prove it by 2 pm tomorrow?"`)*

| # | Severity | Type | Finding | Evidence (file + quote) | Proposed change | Source (if Fact) |
| --- | --- | --- | --- | --- | --- | --- |
| 7.1 | Critical | Fact | **Wrong EU AI Act application dates and unverified 2027 delay.** Prohibited practices applied **2 Feb 2025** and GPAI rules applied **2 Aug 2025**—NOT "Since 2 August 2026". Annex III high-risk rules were enacted for **2 Aug 2026**; claiming "2 December 2027" without citing an enacted amending regulation is unsourced/unverified. Also omits **Art. 4 AI literacy** (in force 2 Feb 2025). | `module-7/concept.md`: `"Since 2 August 2026 the EU AI Office and national authorities enforce the bans on prohibited practices, the duties of general-purpose model providers..."` / `"Annex III (hiring, credit, education) apply from 2 December 2027"` | Rewrite the EU AI Act calendar accurately from Regulation (EU) 2024/1689 Art. 113, add Art. 4 AI literacy, and cite any enacted 2025/2026 EU amending regulation verbatim if an Annex III postponement became law. (See Rewrite 1.) | Regulation (EU) 2024/1689 (EU AI Act), OJ L, 12 July 2024, Art. 4, Art. 5, Art. 50, Art. 113. Enactment of 2 Dec 2027 Annex III delay: Unverified. |
| 7.2 | Critical | Fact | **Outdated CCPA/CPPA enforcement and conflated ADMT compliance dates; stale HIPAA minimum fine.** CCPA enforcement has included the **CPPA** since 2023; penalties were inflation-adjusted in Jan 2025 ($2,663 / $7,988); CCPA ADMT regulations took effect 1 Jan 2026 but phase in ADMT opt-out compliance on **1 Jan 2027**; HIPAA's $137 minimum is from 2023. | `module-7/concept.md`: `"California Attorney General... up to $7,500 per violation"` / `"ADMT... took effect on 1 January 2026"` / `"Civil fines from $137 to over $2 million"` | Add CPPA alongside the CA Attorney General; note inflation-adjusted penalty tiers; distinguish the Jan 2026 effective date from phased ADMT/audit compliance deadlines; update HIPAA to reference annual HHS inflation-adjusted tiers (45 CFR Part 102). (See Rewrite 1.) | Cal. Civ. Code § 1798.199.90 & CPPA 2025 inflation adjustment (effective 1 Jan 2025); CPPA Final ADMT/Audit/Risk Assessment Regs (OAL approved Sept 2025); HHS 45 CFR Part 102. |
| 7.3 | Critical | Fact | **Cryptographic shredding of vector text ignores embedding inversion risk under GDPR Art. 17.** Peer-reviewed research proves dense embeddings can be inverted to reconstruct sensitive text; leaving unencrypted embeddings of PII in a vector index after deleting the text key does not guarantee lawful erasure. | `module-7/concept.md`: `"The embedding may stay in the index, but the text behind it can no longer be recovered."` | Qualify this claim: state that embeddings themselves can leak personal data via inversion attacks, so regulated PII should be stripped *before* embedding, or stored in per-tenant/deletable namespaces that purge vectors on erasure. | Morris, J. X. et al. (2023), *Text Embeddings Reveal (Almost) As Much As Text*, EMNLP 2023. |
| 7.4 | Major | Fact | **DoNotPay case study omits the $193,000 FTC penalty and narrows the charge; contrast case cites vendor PR.** The FTC charged DoNotPay with never testing whether its AI worked as a lawyer at all (not merely lacking paperwork); FAIRLY AI's ISO 42001 story is sourced solely to its auditor's marketing blog. | `module-7/case-study.md`: `"Prescient Security. (2025, March 31). How FAIRLY AI strengthened their AI governance by achieving ISO 42001 compliance."` | State the $193,000 FTC monetary judgment and core "untested claims" finding from the FTC order; replace the Prescient Security marketing post with ISO/IEC 42001:2023 primary documentation or an independently reported governance case. | FTC Press Release & Proposed Order, *In the Matter of DoNotPay, Inc.* (25 Sept 2024); ISO/IEC 42001:2023 (Dec 2023). |
| 7.5 | Major | Judgement | **Brittle 2024/2025 Lab dependencies and unaddressed regex false positives.** Pinning `ragas==0.2.15`, `langchain<0.4`, `gpt-4o-mini`, and `Python 3.10 to 3.12` in Dec 2026 guarantees install failures on modern machines; the `PHONE` regex falsely redacts 9–14 digit invoice/order IDs without teaching that pitfall. | `module-7/lab.md`: `"Python 3.10 to 3.12 (the pinned RAGAS stack in Part B is not tested on newer versions)"` / `"(\"PHONE\", re.compile(r\"\\+?\\d(?:[ .-]?\\d){8,13}\\b\"))"` | Update Part B to a lightweight, current eval runner (or dependency-free LLM-as-a-judge script compatible with Python 3.12+); add a test case in Part A showing `PHONE` corrupting a 10-digit order number so learners see the precision/recall trade-off. | — |
| 7.6 | Minor | Judgement | **Jargon in subtitle and bloated Deliverable.** "RAGAS" and "evals" mean nothing to a CFO; an 11-section governance template is unrealistic as a "one to three pages" working document and duplicates Module 4's audit trail. | `module-7/module.md`: `"sub: Privacy law, hard guardrails, RAGAS, audit"` · `module-7/deliverable.md`: `"One to three pages"` (11 tables/sections) | Change subtitle to *"Privacy law, hard guardrails, accuracy testing, audit"*; trim Deliverable Section 8 to compliance-specific fields (referencing M4 for tamper-evidence) and merge Sections 6 & 7. | —

 |

---

### Module 8 — Ethics & personal project

The Mailroom Metaphor (turning abstract ethics into concrete controls with named owners) and the August 2025 Commonwealth Bank of Australia case are strong, executive-ready anchors. However, the module is undermined by an outdated 2018 non-agentic case study with a trivial recall quiz, a misplaced multi-agent architecture section bolted into the middle of Ethics, an outdated hyperscaler CapEx figure, and a capstone Adoption Plan template that breaks handoffs from Modules 1, 2, 6, and 8's optional Lab.

**Rewritten leadership question:** *"Who is personally accountable when the agent fails, how does work change for our people, and does the complete business case justify board funding?"* (The current question addresses only workforce transition, missing accountability and the capstone investment decision.)

| # | Severity | Type | Finding | Evidence (file + quote) | Proposed change | Source (if Fact) |
| --- | --- | --- | --- | --- | --- | --- |
| 8.1 | Critical | Judgement | **Capstone Adoption Plan breaks four upstream links and omits board-essential sections.** Section 3 asks for untaught CapEx/OpEx and break-even; Section 2 asks for orchestration patterns never taught in M2; Section 8 renames M6's KPIs; Appendix requires the optional M8 Lab (`Mailroom map`). Procurement/vendor risk and kill criteria are missing. | `module-8/deliverable.md`: `"assembles the deliverables of modules 1 to 7, plus this module's mailroom map."` / `"Orchestration (single agent, supervisor, shared artifact)"` / `"Break-even point:"` | Align Section 8 KPIs to M6; embed the Mailroom worksheet in `deliverable.md` (not Lab-only); move Supervisor/Blackboard to M2; upgrade Section 3 into a CFO-grade business case (hard vs. soft savings, CapEx/OpEx, sensitivity, kill criteria) and add a brief Vendor/Contract Risk row. (See Rewrite 3.) | — |
| 8.2 | Major | Fact | **Hyperscaler CapEx figure is severely understated for Dec 2026, and multiple facts are unsourced.** Combined annual CapEx of Microsoft, Alphabet, Amazon, and Meta already exceeded $300B in 2025 (and rose further in 2026), not "$100 to $150 billion a year". CBA (Aug 2025), FCC robocall ban (Feb 2024), and the 85% estimate lack citations. | `module-8/concept.md`: `"The hyperscalers (Microsoft, Alphabet, Amazon, Meta) are investing upwards of $100 to $150 billion a year in GPU clusters"` / `"Dr. Abel Sanchez estimates that 85% of enterprise use"` | Update to "over $300 billion a year combined (2025–2026)" citing FY2025 10-K filings; cite FCC 24-17 (8 Feb 2024) and Reuters/ABC Australia (Aug 2025) for CBA; cut the third repetition of the 2019 CEO voice clone. | Microsoft, Alphabet, Amazon, Meta FY2025 Form 10-K filings (2026); FCC Declaratory Ruling 24-17 (8 Feb 2024); Reuters/ABC Australia (Aug 2025). 85% estimate: Unverified. |
| 8.3 | Major | Judgement | **Amazon hiring tool (2018) case study is 8 years old, spoiled in M6, non-agentic, and has a weak recall quiz.** Its quiz asks for the headline fact with three obviously false distractors ("a programming bug", "explicit gender field", "instructed to favour men"). | `module-8/case-study.md`: `"In 2018 Amazon scrapped it"` / `"What was the root cause of the bias in Amazon's recruiting tool?"` | Replace with a 2025–2026 workforce/fairness case—either **Commonwealth Bank of Australia (Aug 2025)** on premature workforce cuts or **Mobley v. Workday (collective action certified May 2025)** on vendor AI screening liability—with a decision-making quiz. | *Mobley v. Workday, Inc.*, N.D. Cal., collective action certification order (16 May 2025); Reuters (Aug 2025) on CBA. |
| 8.4 | Major | Judgement | **Multi-agent architecture section ("When one agent becomes several") does not belong in Ethics.** Dropping Supervisor vs. Blackboard patterns right before the Adoption Plan disrupts the ethics/workforce narrative and hides an M2 decision in M8. | `module-8/concept.md`: `"## When one agent becomes several"` / `"Supervisor (hierarchical)... Shared artifact (blackboard)"` | Move this section verbatim into Module 2 ("One agent or a team?"), replacing the obsolete 1995 Russell & Norvig taxonomy. | — |
| 8.5 | Minor | Judgement | **Nonsensical fairness control in `mailroom_map.py`.** The example workflow is B2B supplier invoice handling, yet its fairness control calls for a "Disparate impact test on a synthetic supplier set"—conflating B2B vendor payments with protected-class demographic fairness. | `module-8/lab.md`: `"\"Fairness (no group disadvantaged)\": (\"Disparate impact test on a synthetic supplier set before each release\", \"Procurement analyst\")"` | Change the invoice example's fairness check to something realistic (e.g., "Audit payment-delay rates across small vs. enterprise suppliers so small vendors aren't penalised by strict formatting checks") or switch the example to a customer/employee-facing workflow where demographic disparate impact applies. | —

 |

---

## 4. Concrete rewrites

### Rewrite 1 — Accurate EU AI Act, CCPA/CPPA & HIPAA regulatory guidance (`module-7/concept.md`, replacing the last two bullets of "Where privacy law hits your architecture" and updating the Privacy Laws table notes)

> * **Know the EU AI Act calendar (Regulation (EU) 2024/1689, Art. 113).** Three obligations are already in force: bans on prohibited AI practices (Art. 5) and the **AI literacy duty** for staff operating AI systems (Art. 4) have applied since **2 February 2025**; obligations for general-purpose AI (GPAI) model providers (Chapter V) have applied since **2 August 2025**. Under the enacted text, transparency rules (Art. 50—telling users they are interacting with an AI and marking synthetic content) and Annex III high-risk rules (hiring, credit, education, essential services) were scheduled for **2 August 2026**, with AI embedded in regulated products following on **2 August 2027** *(check with EU legal counsel for any enacted Commission Omnibus extensions to Annex III compliance deadlines)*. Fines reach €35 million or 7% of worldwide turnover for prohibited practices, and €15 million or 3% for most other breaches.
> * **California (CCPA/CPRA) and US health care (HIPAA).** CCPA enforcement is shared between the California Attorney General and the **California Privacy Protection Agency (CPPA)**, with statutory penalties adjusted annually for inflation ($2,663 per violation and $7,988 per intentional violation from January 2025). The CPPA's regulations on Automated Decisionmaking Technology (ADMT), risk assessments, and cybersecurity audits took effect on **1 January 2026**, with phased compliance deadlines (including pre-use ADMT notices and opt-out rights phasing in from **1 January 2027**). For US health data, HIPAA civil monetary penalties are similarly inflation-adjusted annually by HHS under 45 CFR Part 102, and every external AI vendor touching PHI requires a signed Business Associate Agreement (BAA).
> * **GDPR erasure and vector stores (Art. 17).** Cryptographic shredding of source text is helpful, but research shows dense text embeddings can sometimes be inverted to recover sensitive input. Strip direct personal identifiers *before* creating embeddings, or partition vector indexes by tenant/subject so vectors themselves can be deleted on erasure requests.
> 
> 

---

### Rewrite 2 — Scenario-based economics quiz replacing the verbatim-copy question (`module-1/concept.md`, replacing the final `:::check` block)

```markdown
:::check
Your support agent handles 100,000 tickets a month. Each ticket averages 3 agent steps, and your 12 tool definitions add 2,000 input tokens to every step on top of 500 tokens of prompt/history, plus 300 output tokens per step. Running a frontier model ($5 / 1M input, $20 / 1M output) for all steps costs $5,550/month. If you route 80% of steps to a small model ($0.20 / 1M input, $0.80 / 1M output), enable prompt caching (cutting tool-definition input cost by 70%), and 10% of small-model steps fail a code check and escalate to the frontier model, what is the biggest remaining risk to your actual monthly budget?

- [ ] a. Token rates will immediately double once you cross 100,000 tickets
- [ ] b. Output tokens on the small model will exceed the frontier model's total bill
- [x] c. Non-token costs—engineering upkeep, nightly eval runs, monitoring infrastructure, and human review of escalated tickets—plus unpruned conversation history
- [ ] d. Prompt caching will increase latency by 250× on routed requests

### Hint a
Provider token rates generally fall or offer volume discounts at scale; rate hikes are rarely why agent budgets overrun.

### Hint b
At $0.80 per 1M output tokens (25× cheaper than the frontier tier), small-model output tokens remain a small fraction of the bill.

### Hint d
Prompt caching reuses pre-computed prefixes and typically reduces time-to-first-token rather than multiplying latency.

### Explanation
Correct. Once routing and prompt caching cut raw token spend by 60–80%, the dominant costs shift off the token calculator: engineering maintenance, nightly evaluation suites, observability platforms, human review of escalated cases, and quadratic context growth if long conversations are not pruned.
:::

```

---

### Rewrite 3 — CFO-ready Business Case & Cost section (`module-8/deliverable.md`, replacing Section 3 `## 3. Cost considerations`)

```markdown
## 3. Business case and cost considerations
Reuses: cost estimate (module 1), rollout stages (module 6). Prices verified on (date):

### 3.1 12-month cost budget (CapEx vs. OpEx)
Note: Confirm CapEx capitalisation rules (e.g. internal-use custom software vs. SaaS/API OpEx) with Finance.

| Cost line | One-off build / setup (CapEx or Year-1 OpEx) | Recurring monthly (OpEx) | 12-month total | Spend cap / control |
|---|---|---|---|---|
| Model tokens & caching (routed mix, incl. escalation buffer) | — | | | Hard monthly API ceiling: $ |
| Platform / SaaS agent licences & hosting | | | | |
| Data preparation, ACL cleanup & legacy integration | | — | | |
| Evaluation runs (golden dataset, red-teaming, CI/CD) | | | | |
| Engineering & Day-2 maintenance (model/prompt upgrades) | | | | |
| Human-in-the-loop review (Crawl & Walk phases) | — | | | |
| Training, co-design & change management | | | | |
| **Total 12-month cost** | | | | |

### 3.2 Benefit realisation (hard P&L vs. soft capacity)
Do not count fractional minutes saved as cash savings unless a budget line actually shrinks or revenue rises.
- **Hard P&L savings** (avoided hires, BPO/vendor fee reduction, reduced error write-offs): $____ / year (mechanism: ____)
- **Soft capacity freed** (hours reallocated to higher-value work, NOT counted in cash payback): ____ hours / month
- **Revenue / retention uplift** (if measurable and owned by a commercial leader): $____ / year (assumption: ____)

### 3.3 Payback, downside sensitivity & kill criteria
- **Base-case payback period (months, on hard P&L impact only):**
- **Downside scenario** (adoption 50% below target OR override rate stays at 25%): revised 12-month net impact = $____
- **Kill / stop-loss trigger:** We halt and decommission the pilot if [metric] is not met by [date] or cumulative spend exceeds $____ without passing Crawl → Walk.

```

---

### Rewrite 4 — Quick Triage Gate to preserve the MIT 8-module backbone and fix the M1→M5 sequencing break (`module-1/deliverable.md`, insert directly before `## 1. The workflow`)

```markdown
## 0. Quick triage gate (complete before pricing)
Before investing Modules 1–4 in this workflow, verify that it is eligible for a first agent. You will refine full organisational maturity in Module 5, but failing any gate below means you should pick a narrower or lower-risk workflow now.

| Gate | Pass? (Yes / No) | If "No", how you will narrow it right now |
|---|---|---|
| **One bottleneck, not a whole department** (repeatable task taking <30 min per occurrence today) | | |
| **Not a high-risk regulated decision** (no autonomous hiring, promotion, credit scoring, or clinical diagnosis) | | |
| **Data is reachable without a multi-year ERP rewrite** (existing API, export, or clean document store) | | |
| **Clear owner & measurable baseline** (a named manager already tracks volume, cost, or error rate) | | |

```

---

### Rewrite 5 — Updated Klarna 2024–2025 timeline & lesson (`module-1/case-study.md`, append to `## Timeline` and `## Lessons`)

```markdown
### May 2025 · Quality pullback and rehiring

A year after the headline rollout, Klarna's CEO publicly acknowledged that pushing AI cost-cutting too far had lowered service quality. The company began recruiting human customer-service staff again on flexible models so customers could reliably reach a real person when needed.

## Lessons (additions)

- Early volume headlines are not the steady state. Klarna's 2025 rehiring shows that over-automating customer contact erodes quality and forces expensive course corrections—exactly why you track satisfaction and repeat contacts alongside cost.
- Treat initial savings forecasts ($40M projected) as hypotheses until they survive a full year of real customer edge cases and human-escalation staffing costs.

## Sources (addition)

- Klarna. (2024, February 27). Klarna AI assistant handles two-thirds of customer service chats in its first month [Press release].
- Bloomberg. (2025, May). Reporting on Klarna CEO Sebastian Siemiatkowski's remarks on reversing excessive AI cost-cutting and rehiring human support agents.

```

---

## 5. What NOT to change

* **The "Wizard vs. Robot" mental model (`module-2/concept.md`):** Separating the stateless probabilistic LLM from deterministic orchestrating software is the clearest executive explanation of agent architecture in the programme.


* **Soft vs. hard guardrails and the "rule in a prompt is a wish" refrain (`module-2`, `module-4`, `module-7`):** Consistently reinforcing that legal and financial ceilings belong in code outside the model is accurate, memorable, and high-value.


* **The 4-part loop (`Perceive → Reason → Act → Reflect`) and the "hallucination paradox" (`module-1/concept.md`):** Explaining *why* fluent reasoning chains increase human over-reliance hits a real 2025–2026 failure mode.


* **The Mailroom Metaphor (`module-8/concept.md`):** Turning abstract AI ethics into five concrete operational controls (privacy, access control, logging, cargo refusal, named supervisor) resonates immediately with business leaders and boards.


* **Saskia Listle's decomposition rule & "rewrite stable steps as plain code" (`module-6/concept.md`):** Teaching leaders to graduate 95%-predictable LLM steps back into cheap deterministic scripts is elite practitioner wisdom.


* **Module 4's `injection_hunter.py` + `tool_gate.py` Lab (`module-4/lab.md`):** Letting technical learners watch a semantic injection beat a regex filter and then get stopped cold by a least-privilege tool gate and hash-chained log is outstanding pedagogy.


* **The "2 pm regulator test" (`module-7/concept.md`):** Framing compliance readiness as "what evidence can you hand over by 2 pm tomorrow?" cuts through legal abstraction and focuses executives on operational auditability.



---

## 6. Open questions

1. **MIT curriculum licensing / fidelity constraints:** Are you contractually or pedagogically required to preserve MIT's exact assignment prompts (e.g., Assignment 1.1 write-up, Assignment 5.1, the 2012 Knight Capital / 2018 Amazon cases, and the 8-module sequence), or can you replace dated MIT cases and streamline overlapping deliverable sections freely?


2. **Delivery format and facilitator support:** Is this purely self-paced, or are there live facilitators, executive coaches, or peer-review clinics reviewing each module's deliverable? Without live feedback, a non-technical executive filling out Module 2 (architecture) and Module 7 (governance) alone will struggle with technical blanks.
3. **Target learner profile (company size and geography):** What share of learners come from EU mid-market companies (<1,000 staff, subject to works councils and buying SaaS tools) versus US Fortune 500 enterprises with dedicated MLOps teams? This dictates how deeply to build out the "Buy/SaaS" and EU labour-law tracks.
4. **Badge & LMS architecture:** Does the learning platform enforce `badge.how` programmatically (requiring Lab submission), or are badges self-attested/manual? This determines how urgently `module.md` badge criteria must be decoupled from Labs.
5. **EU AI Act Omnibus status as of December 2026:** Because this review was conducted offline without live Official Journal lookup, you must confirm with EU legal counsel whether an amending regulation formally postponed Annex III high-risk application to 2 December 2027—and cite that exact Official Journal reference in `module-7/concept.md` and `module-7/deliverable.md`.
