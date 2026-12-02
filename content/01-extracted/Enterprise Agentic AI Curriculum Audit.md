---
kind: extracted
source: RAW_content/Enterprise Agentic AI Curriculum Audit.docx
source_hash: e57e46c859ca88c6b5b04cad3b6ab1b0d56bdc6a50374db78a9d081f867f584e
body_hash: by-hand
extractor: pandoc 3.10 by hand (-t gfm --wrap=none), see content/pipeline/01-extract.md
---
# Curriculum Audit: AI Integration in Organisations

The file ai-learner-course.md was not attached in the workspace<sup>1</sup>. Accordingly, this audit evaluates the course from the module outline provided and cross-checks it against official MIT Professional Education program documentation \[1, 2, 3, 4, 5\]<sup>2</sup>. Full unit readings, quiz questions, and unlisted units (such as Labs in Modules 2–8 and Deliverables in Modules 1, 2, 3, 5, and 7) remain UNVERIFIED until the complete manuscript is reviewed.

As of December 2026, the course preserves the 8-module thematic sequence of MIT Professional Education's *Applied Agentic AI for Organizational Transformation* and captures practical production themes such as model routing, Model Context Protocol (MCP) grounding, and cybersecurity risk mapping. However, the outline omits active 2026 laws and technical standards—most critically the EU AI Act, California's 2026–2027 automated decision-making rules, the November 2026 HIPAA Privacy Final Rule, the July 2026 MCP specification, the Agent2Agent (A2A) protocol, NIST's AI cybersecurity and agent standards work, and OWASP's 2026 agentic security guidance—while showing internal overlap across Modules 3, 4, and 7 and dropping several core MIT assignments.

## A. Executive Summary

*Opinion (overall verdict and ranking):* The 8-module structure is sound and should be kept, because its progression from technical foundations to governance and adoption remains appropriate for professional learners in 2026. The 10 highest-impact fixes below are ranked by regulatory exposure, technical accuracy in 2026 enterprise systems, and alignment with the MIT blueprint.

1.  **Add the EU AI Act and its 2026–2028 enforcement timeline (Module 7, Concept & Deliverable):** The outline covers GDPR, CCPA, and HIPAA but omits the EU AI Act, even though enforcement powers for prohibited AI practices, General-Purpose AI (GPAI) model duties, and transparency rules took effect on 2 August 2026, bans on non-consensual intimate material and child sexual abuse material (CSAM) took effect on 2 December 2026, and Annex III high-risk rules apply from 2 December 2027, with fines up to €35 million or 7% of total worldwide annual turnover \[20\]<sup>7</sup>.

2.  **Update CCPA and HIPAA to 2026 rules (Module 7, Concept):** California's updated CCPA regulations covering cybersecurity audits, risk assessments, and Automated Decisionmaking Technology (ADMT) took effect on 1 January 2026, with ADMT compliance mandatory from 1 January 2027 and risk assessments for pre-2026 processing due by 31 December 2027 \[22, 23\]<sup>8</sup>. In healthcare, the U.S. Department of Health and Human Services (HHS) Office for Civil Rights issued a HIPAA Privacy Rule Final Rule on 16 November 2026 \[24\]<sup>10</sup>.

3.  **Update MCP to the July 2026 specification and add the Agent2Agent (A2A) protocol (Module 3, Concept & Case study):** Teaching MCP only as an M × N → 1 × N tool connector omits the 28 July 2026 MCP specification (stateless core, Multi Round-Trip Requests, header-based routing, cacheable list results, authorization hardening, formal extensions, and 12-month deprecation governance under SEP-2596) \[6, 7\]<sup>11</sup> as well as the Linux Foundation's A2A v1.0.0 protocol, which standardizes cross-agent task delegation via Signed Agent Cards across more than 150 organizations \[9, 10, 11\]<sup>14</sup>.

4.  **Integrate OWASP Agentic Security Standards and NIST AI Guidance (Module 4, Concept & Deliverable):** NIST CSF 2.0 alone is outdated for AI without NIST's Preliminary Draft *Cyber AI Profile* (NIST IR 8596, December 2025; workshop report NIST IR 8607, August 2026), NIST's *AI Agent Standards Initiative* (17 February 2026), and the *OWASP Top 10 for Agentic Applications for 2026* (published December 2025) alongside the *OWASP Agentic Skills Top 10 (AST10) v1.0-2026* \[13, 15, 16, 17, 19\]<sup>17</sup>.

5.  **Separate Execution Safety (Module 3), Security Forensics (Module 4), and Compliance Lineage (Module 7):** Audit trails appear in both Module 4 and Module 7 without role distinction, and kill-switches in Module 3 overlap with hard guardrails in Module 7. Assigning execution bounds to Module 3, adversarial monitoring and incident recovery logs to Module 4, and legal documentation and risk-assessment lineage to Module 7 resolves these overlaps.

6.  **Add Agent Identity, Non-Human Permissions, and Supply-Chain Security (Module 4, Concept & Lab):** Stanford HAI reports 362 documented AI incidents (up from 233 in 2024, a 55.4% increase) \[25\]<sup>22</sup>. Both NIST's February 2026 agent initiative \[16\]<sup>20</sup> and OWASP AST10 \[19\]<sup>18</sup> treat agent identity, scoped authorization, and third-party tool/skill supply chains as primary operational risks.

7.  **Restore Missing MIT Core Elements Across Modules 2, 3, 5, 7, and 8:** The outline omits MIT's HTML vibe-coding prototype lab (Module 2), customer-facing agent empathy calibration (Module 3), product-design baseline and AI-enabled Business Process Outsourcing (BPO) impact analysis (Module 5), healthcare regulatory guiding questions and the Risk–Speed Quadrant Framework (Module 7), and staffing/training cost estimation plus the executive presentation option (Module 8) \[2, 3, 4\]<sup>3</sup>.

8.  **Anchor Token Economics and Financial KPIs to Observed Enterprise Constraints (Modules 1 and 6, Concept & Deliverable):** McKinsey reports that while 40% of large organizations (annual revenue over \$1 billion) are scaling AI agents, roughly 20% of surveyed organizations report operating and token costs constrain AI usage, and only about 6% report at least 5% EBIT impact \[26\]<sup>23</sup>. Module 6's financial KPIs should benchmark agent costs against the fully loaded cost of the work replaced \[26\]<sup>23</sup>.

9.  **Clarify Evaluation Tooling Status and Restore Sandboxing (Module 7, Concept & Lab):** Stanford HAI notes that frontier model evaluation tools are struggling to stay relevant as models converge \[25\]<sup>22</sup>, while MIT stresses sandboxing and structured testing before deployment \[5\]<sup>6</sup>. Because independent 2026 Tier 1 or Tier 2 evidence on RAGAS and specific alternatives is unavailable (UNVERIFIED), Module 7 should treat RAGAS as one example inside a broader sandbox validation process.

10. **Align Case Studies, Terminology, and Technical Prerequisites Across Modules (Modules 1–8):** *Opinion:* Pairing Knight Capital (2012) in Module 3 with a 2026 regulatory enforcement example such as the CPPA's July 2026 sectoral audit of gig-economy platforms \[23\]<sup>9</sup> makes risk concrete for 2026 learners, while clearly marking coding labs as optional preserves MIT's accessibility for non-programmers \[1, 4\]<sup>2</sup>.

## B. MIT Fidelity

Comparison against MIT Professional Education's official 8-week syllabus (*Applied Agentic AI for Organizational Transformation*, led by Abel Sanchez and John R. Williams, \$3,250, 7 CEUs) \[1, 2, 3, 4, 5\]<sup>2</sup> shows high structural fidelity at the module level alongside several unit-level omissions and technical additions.

|  |  |  |
|----|----|----|
| **Dimension** | **Kept from MIT Blueprint** | **Dropped or Weakened vs. MIT Blueprint** |
| **Course Arc & Audience** | Keeps the 8-module progression across four pillars: foundations, digital ecosystem integration, responsible governance, and strategic adoption roadmap \[4\]<sup>5</sup>. | MIT states that no prior programming or AI experience is required \[1, 4\]<sup>2</sup>. The outline raises the technical threshold with prompt routing code (M1), harness engineering (M2), MCP/kill-switches (M3), and RAGAS/golden datasets (M7). |
| **Module 1** | Keeps generative vs. agentic foundations, reasoning and multimodal uses, model types, and AI system cost evaluation \[2, 3\]<sup>3</sup>. | Adds a model-routing lab (small vs. frontier model). MIT keeps M1 focused on terminology, capabilities, and cost feasibility \[2, 3\]<sup>3</sup>. |
| **Module 2** | Keeps emerging agentic platforms, open-source vs. proprietary selection criteria, and vibe coding concepts \[2, 3\]<sup>3</sup>. | **Drops** MIT's hands-on *Vibe Coding: AI-Assisted Prototyping* assignment (prompting AI for a visual mock-up and functional HTML landing page, saving, and re-uploading it) \[2, 3\]<sup>3</sup>. Adds harness engineering and multi-agent comparisons. |
| **Module 3** | Keeps connecting agents to digital ecosystems via APIs and evaluating workflow improvements, risks, and success metrics \[2, 3\]<sup>3</sup>. | **Drops** MIT's structured email-style integration proposal, optional **Discord-based AI agent** build \[2, 3\]<sup>3</sup>, and **customer-facing agent empathy calibration and response tuning** \[4, 5\]<sup>5</sup>. Replaces them with MCP, legacy systems, and Knight Capital. |
| **Module 4** | Keeps cybersecurity risks (prompt injection, deepfakes, disinformation), NIST CSF mapping, access control, monitoring, and accountability \[2, 3\]<sup>3</sup>. | **Weakens** MIT's required deliverable scope: MIT requires a structured plan addressing **stakeholders, staff training, incident response procedures, and all five NIST CSF domains (Identify, Protect, Detect, Respond, Recover)** \[2, 3\]<sup>3</sup>, whereas the outline narrows this to a risk-mapping memo. |
| **Module 5** | Keeps agents by business function, **centralized vs. embedded** architecture trade-offs, and the **5-stage AI maturity cycle** \[5\]<sup>6</sup>. | **Drops** MIT's baseline analysis and integration plan for a **product design workflow** and the assessment of **AI-enabled Business Process Outsourcing (BPO)** opportunities and organizational impact \[2\]<sup>3</sup>. Substitutes "Minimum Viable Agent." |
| **Module 6** | Keeps "The Last Mile: From Pilot to Practice," business-aligned KPIs, feedback loops, and addressing internal resistance \[2, 3, 5\]<sup>3</sup>. | Adds voice agents, ADKAR, Crawl-Walk-Run, and a 4D KPI scorecard. MIT specifies 3 to 5 business-aligned KPIs without prescribing ADKAR or voice agents \[2, 3\]<sup>3</sup>. |
| **Module 7** | Keeps governance planning integrating GDPR, CCPA, and HIPAA, testing, risk mitigation, and compliance documentation \[1, 3, 4\]<sup>2</sup>. | **Drops** MIT's **Risk–Speed Quadrant Framework** and **healthcare regulatory guiding questions** \[2, 3\]<sup>3</sup>. Weakens MIT's emphasis on **sandboxing** \[5\]<sup>6</sup> by specifying RAGAS and golden datasets. |
| **Module 8** | Keeps synthesis into an organizational AI Adoption Plan (context, technology choice, costs, security, KPIs) and ethical risk mitigation \[3\]<sup>3</sup>. | **Weakens** MIT's cost breakdown by omitting explicit **staffing and training costs**, and **drops** the **executive presentation** capstone option \[2, 3\]<sup>3</sup>. Adds the non-MIT "Mailroom Metaphor." |

## C. Per-Module Audit

The table below audits checkable claims, standards, laws, coherence, and pedagogical choices as of December 2026. Claims inside the missing ai-learner-course.md file are noted as UNVERIFIED.

|  |  |  |  |  |  |  |  |
|----|----|----|----|----|----|----|----|
| **Module** | **Unit** | **Claim or topic** | **Problem** | **Evidence as of 2026** | **Proposed fix** | **Source tier** | **Priority** |
| **All** | Case study, Lab, Deliverable | Missing unit texts and unlisted Labs (M2–M8) / Deliverables (M1, M2, M3, M5, M7) | Missing / Incoherent | ai-learner-course.md is not attached<sup>1</sup>. Only M1 lists a Lab and only M4, M6, and M8 list Deliverables in the outline, despite the stated 5-unit structure per module. | Verify full unit alignment once ai-learner-course.md is available; ensure every module contains its promised Case study, Lab (marked optional for non-coders), and Deliverable. | Tier 1 (Workspace check) | High |
| **M1** | Concept & Lab | Token economics, model tiering, routing, and model pricing | Outdated / UNVERIFIED | McKinsey reports roughly 20% of surveyed organizations say operating and token costs constrain AI use \[26\]<sup>23</sup>. Live December 2026 vendor API token prices were not retrieved (UNVERIFIED). | Teach routing principles (small vs. frontier models) without hardcoding static prices; link the Lab to official vendor API pricing pages and compare cost per completed task. | Tier 2 | Medium |
| **M1** | Concept | Perceive → Reason → Act → Reflect loop & multimodal pipelines | Accurate (needs precision) | Stanford HAI 2026 reports SWE-bench Verified coding performance rose from 60% to near 100%, while OSWorld computer-use tasks rose from 12% to ~66%, still failing roughly 1 in 3 attempts \[25\]<sup>22</sup>. | Keep the agent loop; add explicit reliability caveats showing that high coding/text benchmarks do not prevent ~33% failure rates in open-ended OS/UI environments \[25\]<sup>22</sup>. | Tier 2 | Low |
| **M2** | Concept | Agentic platforms, open vs. closed, single-agent vs. multi-agent | Outdated / Incoherent | Stanford HAI 2026 confirms open-weight models are more competitive than ever \[25\]<sup>22</sup>. Major clouds (Azure AI Foundry, Copilot Studio, AWS Bedrock AgentCore Runtime) now support A2A alongside frameworks such as LangGraph, CrewAI, and Semantic Kernel \[9, 11\]<sup>14</sup>. Multi-agent is introduced in M2 before protocols are taught in M3. | Evaluate open vs. closed platforms using protocol openness (MCP/A2A) and open-weight self-hosting viability. Keep *business* trade-offs of multi-agent in M2 and move *inter-agent protocol mechanics* to M3. | Tier 1, Tier 2 | Medium |
| **M2** | Lab | Missing Vibe Coding HTML prototype lab | Missing | MIT Module 2 explicitly assigns *Vibe Coding: AI-Assisted Prototyping* (prompting AI to create a visual mock-up and functional HTML code, saving, and re-uploading) \[2, 3\]<sup>3</sup>. | Restore the HTML vibe-coding lab in M2 and contrast rapid AI prototyping with structured harness engineering (testing, schemas, state isolation). | Tier 2 | Medium |
| **M3** | Concept | Model Context Protocol (MCP) (M × N → 1 × N) | Outdated / Incomplete | Under Linux Foundation governance \[11\]<sup>15</sup>, the **28 July 2026 MCP specification** introduced a stateless protocol core, Multi Round-Trip Requests, header-based routing, cacheable list results, authorization hardening, a formal extensions framework, and a 12-month deprecation policy (SEP-2596; next release targeted 30 March 2027) \[6, 7, 8\]<sup>11</sup>. | Update M3 to teach the 2026-07-28 MCP specification and add the complementary **Agent2Agent (A2A) v1.0.0** protocol (Signed Agent Cards, task lifecycles, and Agent Payments Protocol AP2) \[6, 9, 10, 11\]<sup>11</sup>. | Tier 1 | High |
| **M3** | Concept & Case study | Knight Capital (2012), circuit breakers, kill-switches | Outdated / Incoherent | Knight Capital (2012) is a pre-LLM trading software failure. Stanford HAI documented 362 AI incidents (up from 233 in 2024) \[25\]<sup>22</sup>. Named 2025–2026 enterprise agent failure post-mortems are UNVERIFIED in retrieved sources. Kill-switches overlap with M7 hard guardrails, and MIT's customer empathy tuning is missing \[4, 5\]<sup>5</sup>. | Retain Knight Capital briefly as historical context, pair it with documented 2026 regulatory/risk patterns (OWASP ASI01/ASI02 \[17\]<sup>17</sup>; CPPA July 2026 audit \[23\]<sup>9</sup>), define M3 controls as *runtime execution bounds*, and restore MIT's customer-facing empathy calibration. | Tier 1, Tier 2 | Medium |
| **M4** | Concept | Prompt injection, deepfakes, impersonation + NIST CSF 2.0 | Outdated / Incomplete | NIST published **NIST IR 8596** (*Cyber AI Profile*, Preliminary Draft, Dec 2025) and **NIST IR 8607** (Aug 2026), mapping CSF 2.0 to *Secure*, *Defend*, and *Thwart* alongside AI RMF and agentic systems \[13, 14, 15\]<sup>19</sup>, and launched the **AI Agent Standards Initiative** (17 Feb 2026) \[16\]<sup>20</sup>. OWASP released the **Top 10 for Agentic Applications for 2026** (Dec 2025) \[17\]<sup>17</sup> and **Agentic Skills Top 10 (AST10) v1.0-2026** \[19\]<sup>18</sup>. (2025–2026 revisions to NIST AI 600-1 are UNVERIFIED). | Add NIST IR 8596, NIST's Feb 2026 agent identity/security initiative, OWASP Agentic Top 10 (e.g., ASI01 Agent Goal Hijack, ASI02 Tool Misuse), and AST10 v1.0-2026 to M4 Concept. | Tier 1 | High |
| **M4** | Concept & Deliverable | Tamper-evident audit trails & NIST CSF 2.0 security memo | Incoherent / Weakened | Audit trails overlap with M7 ("documentation and audit trails"). MIT M4 also requires **stakeholders, training, incident response procedures, all five CSF domains (Identify, Protect, Detect, Respond, Recover)**, and accountability \[2, 3\]<sup>3</sup>. | Scope M4 audit trails strictly to **tamper-evident security telemetry** for Detect/Respond/Recover. Expand the M4 memo template to require incident response, training, stakeholders, and accountability. | Tier 2 | High |
| **M5** | Concept | 5-stage maturity, agents by function, MVA, centralized vs. embedded | Missing MIT core / UNVERIFIED | MIT M5 explicitly covers **product design workflow baselining** and **AI-enabled BPO** \[2\]<sup>3</sup>. McKinsey 2026 shows 40% of large firms (\>\$1B) scale agents vs. 22% of smaller firms, and ~31% of large firms scale coding agents \[26\]<sup>23</sup>. Industry validation of "5-stage maturity" and "Minimum Viable Agent" in 2026 is UNVERIFIED. | Restore product-design workflow baselining and AI-enabled BPO analysis; add McKinsey's firm-size scaling gap \[26\]<sup>23</sup> and Stanford HAI's finding that single-digit agent deployment persists across most functions \[25\]<sup>22</sup>. | Tier 2 | Medium |
| **M6** | Concept & Deliverable | Voice agents, pilot purgatory, ADKAR, Crawl-Walk-Run, 4D KPI scorecard | Incoherent / UNVERIFIED | 2026 validation of ADKAR, Crawl-Walk-Run, and the 4D KPI label is UNVERIFIED in Tier 1/2 sources. Voice agents appear without prior latency/audio pipeline preparation in M1–M3. However, McKinsey 2026 documents a **70% individual vs. 27% organizational readiness gap** \[27\]<sup>26</sup> and reports only **6% of firms see ≥5% EBIT impact** \[26\]<sup>23</sup>. | Link voice-agent latency/audio constraints back to M1 multimodal pipelines. Ground change management in McKinsey's readiness gap \[27\]<sup>26</sup>, and anchor the Financial KPI in M6's scorecard to **fully loaded work costs** and token operating costs \[26\]<sup>23</sup>. | Tier 2 | Medium |
| **M7** | Concept | GDPR, CCPA, HIPAA (US + GDPR scope) | Outdated / Incomplete | **EU AI Act** enforcement began **2 Aug 2026** (prohibitions, GPAI, transparency) and **2 Dec 2026** (NCII/CSAM), with Annex III high-risk rules on **2 Dec 2027** and fines up to €35M or 7% turnover \[20\]<sup>7</sup>. **CCPA** ADMT/risk-assessment rules took effect **1 Jan 2026**, with ADMT compliance on **1 Jan 2027** and pre-2026 risk assessments due **31 Dec 2027** \[22, 23\]<sup>8</sup>. **HHS OCR** issued a **HIPAA Privacy Final Rule** on **16 Nov 2026** \[24\]<sup>10</sup> (HIPAA Security Rule and 2025–2026 EDPB GDPR updates are UNVERIFIED). | Add the **EU AI Act** as a primary pillar for international learners. Update CCPA with 2026/2027 ADMT and risk-assessment dates, and update HIPAA to cite the Nov 2026 Privacy Final Rule. | Tier 1, Tier 2 | High |
| **M7** | Concept | Soft vs. hard guardrails, RAGAS, golden datasets, documentation & audit trails | UNVERIFIED / Missing MIT core | Independent 2026 evidence on RAGAS and specific eval alternatives is UNVERIFIED; Stanford HAI notes eval tools struggle as frontier models converge \[25\]<sup>22</sup>. MIT M7 teaches the **Risk–Speed Quadrant**, **healthcare regulatory questions** \[2, 3\]<sup>3</sup>, and **sandboxing** \[5\]<sup>6</sup>. Guardrails and audit trails overlap with M3 and M4. | Position RAGAS and golden datasets as baseline techniques inside MIT's sandboxing workflow; restore the Risk–Speed Quadrant and healthcare scenario; scope M7 audit trails to **regulatory lineage and compliance records**. | Tier 2 | Medium |
| **M8** | Concept & Deliverable | Workforce transformation ("Mailroom Metaphor"), ethics, adoption plan | Weakened vs. MIT | Stanford HAI 2026 reports 14%–26% productivity gains in customer support and software development, with weaker or negative effects on tasks requiring more judgment \[25\]<sup>22</sup>; McKinsey 2026 finds 39% expect workforce declines while 43% expect no change \[26\]<sup>23</sup>. MIT M8 requires **staffing and training costs** and an **executive presentation** option \[2, 3\]<sup>3</sup>. | Supplement the "Mailroom Metaphor" with Stanford HAI and McKinsey 2026 workforce data; require **staffing and training cost estimates** and an **executive presentation** in the M8 Deliverable. | Tier 2 | Medium |

## D. Coverage Gaps

Each topic listed for evaluation is assessed below against 2025–2026 Tier 1 and Tier 2 evidence. Topics lacking verification in those sources are marked **UNVERIFIED**.

|  |  |  |  |
|----|----|----|----|
| **Topic** | **Why It Matters in 2026** | **Target Module** | **Target Unit** |
| **EU AI Act** | **Critical gap.** Enforcement powers for prohibited practices, GPAI obligations, and transparency duties became active on 2 August 2026, NCII/CSAM bans applied on 2 December 2026, and Annex III high-risk rules apply on 2 December 2027, with penalties up to €35M or 7% of worldwide annual turnover \[20\]<sup>7</sup>. Essential for an international audience. | M7 | Concept & Deliverable |
| **ISO/IEC 42001** | **UNVERIFIED.** No primary 2025–2026 ISO/IEC 42001 publication update or Tier 2 adoption benchmark was retrieved in the verified source set. *Opinion:* Mention only as an optional management-system pointer in M7 documentation once verified, rather than displacing active statutory obligations. | M7 (if verified) | Concept |
| **Agent identity and permissions** | **Critical gap.** Autonomous agents require distinct identities and least-privilege scopes rather than shared human credentials. NIST's *AI Agent Standards Initiative* (17 Feb 2026) prioritizes agent identity and authorization \[16\]<sup>20</sup>, and OWASP classifies agentic vulnerabilities around tool misuse and unauthorized actions \[17\]<sup>17</sup>. | M4 | Concept & Lab |
| **Agent observability** | **Important gap.** A2A v1.0.0 explicitly incorporates task-state lifecycles and observability \[9, 12\]<sup>16</sup>, and rising AI incidents (362 documented per Stanford HAI \[25\]<sup>22</sup>) make step-level trace logging essential for debugging and operations. Specific 2026 observability vendor rankings remain UNVERIFIED. | M4 (security) & M6 (ops KPIs) | Concept |
| **Computer-use / browser agents** | **Important gap.** Agents increasingly operate operating-system and browser interfaces; Stanford HAI 2026 shows OSWorld task success jumped from 12% to ~66%, yet roughly 1 in 3 attempts still fail \[25\]<sup>22</sup>. Learners need clear guidance on UI-agent sandboxing and human approval gates. | M1 (capabilities) & M3 (grounding) | Concept |
| **Coding agents** | **Critical gap.** Stanford HAI 2026 reports SWE-bench Verified rose from 60% to near 100% \[25\]<sup>22</sup>, and McKinsey 2026 finds ~20% of organizations (31% at large firms) are scaling coding agents, with 32% choosing to build software in-house instead of purchasing \[26\]<sup>23</sup>. Directly impacts build-vs-buy decisions. | M2 (build vs. buy) & M5 (functions) | Concept & Case study |
| **Memory and context engineering** | **Partially verified gap.** Standardizing context delivery is the core role of MCP (2026-07-28 specification) \[6\]<sup>11</sup>, while A2A v1.0.0 explicitly enforces opaque memory boundaries between external agents \[9, 10\]<sup>14</sup>. Quantitative 2026 benchmarks on memory-poisoning rates are UNVERIFIED. | M2 (architecture) & M3 (MCP context) | Concept |
| **Multi-agent protocols** | **Critical gap.** M3 covers MCP (agent-to-tool) but omits **A2A v1.0.0** (agent-to-agent), which is supported by over 150 organizations under the Linux Foundation, embedded in Azure AI Foundry and AWS Bedrock AgentCore Runtime, and extended by AP2 for agent payments \[9, 11\]<sup>15</sup>. | M3 | Concept & Case study |
| **AI supply-chain security** | **Critical gap.** Third-party MCP servers, plugins, and agent skills introduce supply-chain risks. OWASP published the **Agentic Skills Top 10 (AST10) v1.0-2026** covering tool/skill security \[19\]<sup>18</sup>, and EU AI Act Articles 53–55 establish downstream GPAI transparency obligations \[20\]<sup>7</sup>. | M4 | Concept & Deliverable |
| **Cost governance (FinOps for AI)** | **Critical gap.** Multi-step agent loops amplify token consumption; McKinsey 2026 finds ~20% of organizations report operating and token costs constrain AI usage \[26\]<sup>23</sup>. Requires token/step caps during integration and ROI benchmarking against fully loaded labor costs \[26\]<sup>23</sup>. | M1 (unit economics) & M6 (Financial KPI) | Concept & Deliverable |
| **Sovereign / on-prem models** | **Important gap.** Stanford HAI 2026 confirms open-weight models are more competitive than ever \[25\]<sup>22</sup> and documents uneven global adoption (Singapore 61%, UAE 64%, U.S. 28.3%) alongside regional regulation \[20, 25\]<sup>7</sup>. Directly shapes M2 hosting choices and M7 data residency. | M2 (hosting) & M7 (residency) | Concept |

## E. Structural Changes

Per the constraint to preserve the MIT backbone unless broken, **no module-level structural changes (no moves, merges, splits, or reorderings) are recommended.**

*Opinion:* The 8-module sequence—progressing from model economics (M1), platforms (M2), and integration (M3) through cybersecurity (M4), functional scaling (M5), operational rollout (M6), governance (M7), and adoption planning (M8)—remains coherent for non-researcher professionals in 2026. Separating M3 (integration mechanics), M4 (adversarial security), and M7 (legal compliance) prevents overloading learners in any single week, and all 2026 gaps fit cleanly inside existing modules.

Reordering or merging modules would break alignment with MIT's 4-pillar competency progression (Foundations → Ecosystem Integration → Responsible Governance → Strategic Roadmap) \[4\]<sup>5</sup> and blur the distinction between technical security controls (M4) and enterprise compliance (M7). Instead, internal coherence should be strengthened through three unit-level adjustments inside the existing modules:

1.  **Sequence multi-agent concepts before protocol mechanics (M2 → M3):** Keep single-agent vs. multi-agent *organizational and cost trade-offs* in M2, and teach both *MCP (agent-to-tool)* and *A2A (agent-to-agent)* together in M3.

2.  **Establish a consistent three-layer terminology across M3, M4, and M7:** Define M3 as *runtime execution safety* (circuit breakers, timeouts, step/cost caps), M4 as *adversarial security and forensic telemetry* (OWASP ASI/AST10, agent identity, NIST IR 8596 Detect/Respond/Recover audit logs), and M7 as *legal and governance assurance* (EU AI Act, CCPA ADMT, HIPAA, GDPR, Risk–Speed Quadrant, sandboxing, compliance documentation).

3.  **Broaden M7's legal scope for an international audience:** Keep GDPR, CCPA (2026–2027 ADMT rules), and HIPAA (November 2026 Privacy Final Rule) for U.S.-connected organizations, while elevating the **EU AI Act** to a co-equal core topic so international learners understand cross-border statutory obligations rather than a U.S.-plus-GDPR subset \[20, 22, 24\]<sup>7</sup>.

## F. Sources

1.  "Applied Agentic AI for Organizational Transformation (Course Catalog)", MIT Professional Education, 2026, https://professional.mit.edu/course-catalog/applied-agentic-ai-organizational-transformation, Tier 2 (Academic Institution).<sup>2</sup>

2.  "Applied Agentic AI for Organizational Transformation (Syllabus & Assignments)", MIT Professional Education / Global Alumni, 2026, https://online.professionalprogramsmit.com/agentic-ai-organizational-transformation, Tier 2 (Academic Institution).<sup>3</sup>

3.  "Applied Agentic AI for Organizational Transformation (Online Program Overview)", MIT Professional Education, 2026, https://professionalprograms.mit.edu/online-program-agentic-ai-organizational-transformation/, Tier 2 (Academic Institution).<sup>4</sup>

4.  "Applied Agentic AI Course for Organizational Transformation", MIT Professional Education, 2026, https://professionalprograms.mit.edu/blog/artificial-intelligence/applied-agentic-ai-course-for-organizational-transformation/, Tier 2 (Academic Institution).<sup>5</sup>

5.  "Agentic AI Program Curriculum Highlights", MIT Professional Education, 2026, https://professionalprograms.mit.edu/blog/artificial-intelligence/agentic-ai-program-curriculum-highlights/, Tier 2 (Academic Institution).<sup>6</sup>

6.  "The 2026-07-28 Model Context Protocol specification is out", Model Context Protocol (Linux Foundation), July 27, 2026, https://blog.modelcontextprotocol.io/posts/2026-07-28/, Tier 1 (Official Specification Documentation).<sup>11</sup>

7.  "Model Context Protocol Specification Changelog (2026-07-28)", Model Context Protocol (Linux Foundation), July 28, 2026, https://modelcontextprotocol.io/specification/2026-07-28/changelog, Tier 1 (Official Specification).<sup>13</sup>

8.  "Model Context Protocol Development Roadmap", Model Context Protocol (Linux Foundation), August 2026, https://modelcontextprotocol.io/development/roadmap, Tier 1 (Official Specification Documentation).<sup>24</sup>

9.  "Agent2Agent (A2A) Protocol Overview", Linux Foundation A2A Project, 2026, https://a2a-protocol.org/latest/, Tier 1 (Official Specification Documentation).<sup>14</sup>

10. "Agent2Agent (A2A) Protocol Specification v1.0.0", Linux Foundation A2A Project, 2026, https://a2a-protocol.org/latest/specification/, Tier 1 (Official Specification).<sup>16</sup>

11. "A2A Protocol Surpasses 150 Organizations, Lands in Major Cloud Platforms, and Sees Enterprise Production Use in First Year", Linux Foundation, 2026, https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year, Tier 1 (Standards Organization Release).<sup>15</sup>

12. "a2aproject/A2A Official Repository", Linux Foundation / GitHub, 2026, https://github.com/a2aproject/a2a, Tier 1 (Official Specification Repository).<sup>27</sup>

13. "NIST IR 8596: Cybersecurity Framework Profile for Artificial Intelligence (Cyber AI Profile), Preliminary Draft", National Institute of Standards and Technology (NIST), December 16, 2025 (updated 2026), https://csrc.nist.gov/pubs/ir/8596/iprd, Tier 1 (Standards Body / Government).<sup>19</sup>

14. "NIST IR 8596 Preliminary Draft Full Text", National Institute of Standards and Technology (NIST), December 2025, https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8596.iprd.pdf, Tier 1 (Standards Body / Government).<sup>25</sup>

15. "NIST IR 8607: Workshop Summary Report for 'Cyber AI Profile' Hybrid Workshop", National Institute of Standards and Technology (NIST), August 3, 2026, https://www.nist.gov/publications/workshop-summary-report-cyber-ai-profile-hybrid-workshop, Tier 1 (Standards Body / Government).<sup>21</sup>

16. "Announcing the 'AI Agent Standards Initiative' for Interoperable and Secure Innovation", National Institute of Standards and Technology (NIST), February 17, 2026, https://www.nist.gov/news-events/news/2026/02/announcing-ai-agent-standards-initiative-interoperable-and-secure, Tier 1 (Standards Body / Government).<sup>20</sup>

17. "OWASP Top 10 for Agentic Applications for 2026", OWASP GenAI Security Project, December 9, 2025, https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/, Tier 1 (Standards Body).<sup>17</sup>

18. "OWASP Top 10 for Large Language Model Applications (2025)", OWASP GenAI Security Project, 2025 (accessed 2026), https://genai.owasp.org/top-10-for-agentic-applications-2026/, Tier 1 (Standards Body).<sup>29</sup>

19. "OWASP Agentic Skills Top 10 (AST10) v1.0-2026", OWASP Foundation, 2026, https://owasp.org/projects/agentic-skills-top-10, Tier 1 (Standards Body).<sup>18</sup>

20. "The enforcement framework of the AI Act", European Commission (Digital Strategy / EU AI Office), updated November 27, 2026, https://digital-strategy.ec.europa.eu/en/policies/enforcement-ai-act, Tier 1 (Regulator / Law).<sup>7</sup>

21. "AI Pact", European Commission, December 2025–2026, https://digital-strategy.ec.europa.eu/en/policies/ai-pact, Tier 1 (Regulator).<sup>31</sup>

22. "CCPA Updates, Cybersecurity Audits, Risk Assessments, and ADMT Regulations", California Privacy Protection Agency (CPPA), effective January 1, 2026, https://privacy.ca.gov/laws-and-regulations/ccpa-cyber-risk-admt-insurance/, Tier 1 (Regulator / Law).<sup>8</sup>

23. "Preparing for California's 2027 Automated Decisionmaking Rules in the Workplace", American Bar Association (Antitrust Law Section), October 26, 2026, https://www.americanbar.org/groups/antitrust_law/resources/newsletters/californias-2027-automated-decisionmaking-rules/, Tier 2 (Recognized Legal Institution).<sup>9</sup>

24. "HIPAA Privacy Rule: 2026 Privacy Final Rule", U.S. Department of Health and Human Services (HHS Office for Civil Rights), November 16, 2026, https://www.hhs.gov/hipaa/for-professionals/privacy/2026-privacy-final-rule/index.html, Tier 1 (Regulator / Law).<sup>10</sup>

25. "The AI Index 2026 Annual Report", Stanford Institute for Human-Centered AI (HAI), April 2026, https://hai.stanford.edu/assets/files/ai_index_report_2026.pdf, Tier 2 (Recognized Academic Research Institution).<sup>22</sup>

26. "The state of AI", McKinsey & Company (QuantumBlack), 2026 (methodology excerpt incomplete in retrieved text), https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai, Tier 2 (Established Consultancy).<sup>23</sup>

27. "AI is changing work—now it has to change the organization", McKinsey & Company, 2026 (Feb–Apr 2026 panel survey, n=750 employees / 608 leaders), https://www.mckinsey.com/capabilities/people-and-organization/our-insights/ai-is-changing-work-now-it-has-to-change-the-organization, Tier 2 (Established Consultancy).<sup>26</sup>

#### Works cited

1.  [<u>unknown_url</u>](http://docs.google.com/unknown_url)

2.  Applied Agentic AI for Organizational Transformation, [<u>https://professional.mit.edu/course-catalog/applied-agentic-ai-organizational-transformation</u>](https://professional.mit.edu/course-catalog/applied-agentic-ai-organizational-transformation)

3.  Applied Agentic AI for Organizational Transformation, [<u>https://online.professionalprogramsmit.com/agentic-ai-organizational-transformation</u>](https://online.professionalprogramsmit.com/agentic-ai-organizational-transformation)

4.  Applied Agentic AI Course \| MIT Professional Education, [<u>https://professionalprograms.mit.edu/online-program-agentic-ai-organizational-transformation/</u>](https://professionalprograms.mit.edu/online-program-agentic-ai-organizational-transformation/)

5.  How the MIT PE Applied Agentic AI Program Bridges Technology, [<u>https://professionalprograms.mit.edu/blog/artificial-intelligence/applied-agentic-ai-course-for-organizational-transformation/</u>](https://professionalprograms.mit.edu/blog/artificial-intelligence/applied-agentic-ai-course-for-organizational-transformation/)

6.  MIT PE Applied Agentic AI Program: Curriculum Highlights, [<u>https://professionalprograms.mit.edu/blog/artificial-intelligence/agentic-ai-program-curriculum-highlights/</u>](https://professionalprograms.mit.edu/blog/artificial-intelligence/agentic-ai-program-curriculum-highlights/)

7.  The enforcement framework of the AI Act, [<u>https://digital-strategy.ec.europa.eu/en/policies/enforcement-ai-act</u>](https://digital-strategy.ec.europa.eu/en/policies/enforcement-ai-act)

8.  CCPA Updates, Cybersecurity Audits, Risk Assessments, Automated, [<u>https://privacy.ca.gov/laws-and-regulations/ccpa-cyber-risk-admt-insurance/</u>](https://privacy.ca.gov/laws-and-regulations/ccpa-cyber-risk-admt-insurance/)

9.  Preparing for California's 2027 Automated Decisionmaking Rules in, [<u>https://www.americanbar.org/groups/antitrust_law/resources/newsletters/californias-2027-automated-decisionmaking-rules/</u>](https://www.americanbar.org/groups/antitrust_law/resources/newsletters/californias-2027-automated-decisionmaking-rules/)

10. 2026 Privacy Final Rule - HHS.gov, [<u>https://www.hhs.gov/hipaa/for-professionals/privacy/2026-privacy-final-rule/index.html</u>](https://www.hhs.gov/hipaa/for-professionals/privacy/2026-privacy-final-rule/index.html)

11. The 2026-07-28 Specification \| Model Context Protocol Blog, [<u>https://blog.modelcontextprotocol.io/posts/2026-07-28/</u>](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

12. Model Context Protocol Blog, [<u>https://blog.modelcontextprotocol.io/</u>](https://blog.modelcontextprotocol.io/)

13. Key Changes - What is the Model Context Protocol (MCP)?, [<u>https://modelcontextprotocol.io/specification/2026-07-28/changelog</u>](https://modelcontextprotocol.io/specification/2026-07-28/changelog)

14. A2A Protocol, [<u>https://a2a-protocol.org/latest/</u>](https://a2a-protocol.org/latest/)

15. A2A Protocol Surpasses 150 Organizations, Lands in Major Cloud, [<u>https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year</u>](https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year)

16. Agent2Agent (A2A) Protocol Specification, [<u>https://a2a-protocol.org/latest/specification/</u>](https://a2a-protocol.org/latest/specification/)

17. OWASP Top 10 for Agentic Applications, [<u>https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai/</u>](https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai/)

18. OWASP Agentic Skills Top 10, [<u>https://owasp.org/projects/agentic-skills-top-10</u>](https://owasp.org/projects/agentic-skills-top-10)

19. Cybersecurity Framework Profile for Artificial Intelligence (Cyber AI, [<u>https://csrc.nist.gov/pubs/ir/8596/iprd</u>](https://csrc.nist.gov/pubs/ir/8596/iprd)

20. Announcing the "AI Agent Standards Initiative" for Interoperable and, [<u>https://www.nist.gov/news-events/news/2026/02/announcing-ai-agent-standards-initiative-interoperable-and-secure</u>](https://www.nist.gov/news-events/news/2026/02/announcing-ai-agent-standards-initiative-interoperable-and-secure)

21. Workshop Summary Report for "Cyber AI Profile" Hybrid Workshop, [<u>https://www.nist.gov/publications/workshop-summary-report-cyber-ai-profile-hybrid-workshop</u>](https://www.nist.gov/publications/workshop-summary-report-cyber-ai-profile-hybrid-workshop)

22. Artificial Intelligence Index Report 2 0 2 6 - Stanford HAI, [<u>https://hai.stanford.edu/assets/files/ai_index_report_2026.pdf</u>](https://hai.stanford.edu/assets/files/ai_index_report_2026.pdf)

23. The State of AI: Global Survey 2026 \| McKinsey, [<u>https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai</u>](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)

24. Roadmap - What is the Model Context Protocol (MCP)?, [<u>https://modelcontextprotocol.io/development/roadmap</u>](https://modelcontextprotocol.io/development/roadmap)

25. Cybersecurity Framework Profile for Artificial Intelligence, [<u>https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8596.iprd.pdf</u>](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8596.iprd.pdf)

26. AI is changing work. Now it has to change the organization - McKinsey, [<u>https://www.mckinsey.com/capabilities/people-and-organization/our-insights/ai-is-changing-work-now-it-has-to-change-the-organization</u>](https://www.mckinsey.com/capabilities/people-and-organization/our-insights/ai-is-changing-work-now-it-has-to-change-the-organization)

27. Agent2Agent (A2A) is an open protocol enabling ... - GitHub, [<u>https://github.com/a2aproject/a2a</u>](https://github.com/a2aproject/a2a)

28. OWASP Top 10 for Agentic Applications for 2026, [<u>https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/</u>](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/)

29. OWASP Top 10 for Agentic Applications 2026, [<u>https://genai.owasp.org/top-10-for-agentic-applications-2026/</u>](https://genai.owasp.org/top-10-for-agentic-applications-2026/)

30. OWASP Top 10 for Large Language Model Applications, [<u>https://owasp.org/projects/top-10-for-large-language-model-applications</u>](https://owasp.org/projects/top-10-for-large-language-model-applications)

31. AI Pact \| Shaping Europe's digital future - European Union, [<u>https://digital-strategy.ec.europa.eu/en/policies/ai-pact</u>](https://digital-strategy.ec.europa.eu/en/policies/ai-pact)
