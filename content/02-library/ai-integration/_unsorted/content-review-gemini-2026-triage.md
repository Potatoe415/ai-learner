---
kind: note
based_on: content/01-extracted/content-rev-gemini.md
based_on_hash: 8a37e2ea668b
topic: Triage of the December 2026 full-course review (Gemini, three-person panel)
---

## Facts
- The review was run on the full lesson text (43 files) on 2 December 2026. Each fact claim below was checked against a primary or dated secondary page on 2 December 2026; the review itself was written offline. [Review §1, §6 q5]
- EU AI Act, Article 113 as amended (artificialintelligenceact.eu/article/113): Chapters I and II (Art. 4 AI literacy, Art. 5 prohibitions) apply from 2 February 2025; Chapter V (general-purpose AI) and the penalties chapter from 2 August 2025; the general date is 2 August 2026; Annex III high-risk systems from 2 December 2027; high-risk AI in Annex I products from 2 August 2028; new Art. 5 bans from 2 December 2026. The Commission enforcement page (updated 2 December 2026) confirms that the AI Office and national authorities can enforce from 2 August 2026. The review's "wrong dates" finding (7.1) is wrong: the lesson already matches; only the earlier application dates are worth adding.
- Klarna: in a Bloomberg interview (8 May 2025) CEO Sebastian Siemiatkowski said that relying on AI alone for customer service had lowered quality, and that Klarna would hire more human agents "in an Uber type of setup". [CNBC, 14 May 2025]
- OpenAI deprecations page (developers.openai.com/api/docs/deprecations): gpt-4.5-preview shut down 14 July 2025; o1 shut down 23 October 2026; gpt-4o-mini deprecated, shutdown 14 January 2027. Gemini API deprecation page no longer lists Gemini 1.5; gemini-2.0-flash shut down 1 June 2026.
- LangChain was launched in October 2022 as an open-source project by Harrison Chase. [Wikipedia, LangChain]
- IBM agreed on 21 January 2022 to sell Watson Health's healthcare data and analytics assets to Francisco Partners (closing expected Q2 2022); they became a standalone company. [IBM newsroom]
- s1 (Muennighoff et al., arXiv:2501.19393, January 2025) was made by supervised fine-tuning of the existing Qwen2.5-32B-Instruct model on 1,000 reasoning examples, not by training from scratch.
- FTC, 25 September 2024: DoNotPay to pay $193,000; the complaint says it never tested whether its chatbot performed at the level of a human lawyer and never employed attorneys. [ftc.gov]
- Morris, Kuleshov, Shmatikov and Rush, "Text Embeddings Reveal (Almost) As Much As Text", EMNLP 2023: an iterative inversion method recovers 92% of 32-token inputs exactly and extracts full names from clinical notes.
- Amazon, Alphabet, Meta and Microsoft planned combined 2026 capital expenditure close to $700 billion, more than 60% above 2025. [CNBC, 6 February 2026]

## Decisions
- Applied (facts): M1 model names and prices labelled as a past snapshot, LangChain date, Klarna 2025 follow-up; M5 "fine-tuned" not "trained"; M6 Watson Health end; M7 AI Act application dates, embedding inversion, DoNotPay penalty; M8 hyperscaler spending.
- Applied (handoffs): all eight deliverables listed in trail.md; module 8 KPI dimensions aligned on module 6 (technical, operational, financial, adoption and trust); no deliverable needs a lab output (lab rows marked optional, with a no-code fallback); M1 concept quiz no longer repeats the worked example; M8 business case (hard vs. soft savings, capex/opex, downside, stop rule); M1 quick triage gate; M8 lab fairness check made meaningful for suppliers.
- Badges are already earned without labs (labs are optional units, decision 0009); only the `badge.how` wording named labs.
- Not taken, to keep the MIT backbone (8 modules, MIT cases and assignments): replacing the Lisa Mendez story, the agent-type taxonomy, the tone fine-tuning table, the IoT section and the Samsung, Amazon, Hong Kong and Knight Capital cases; moving multi-agent patterns from M8 to M2; renumbering labs.
- The Hong Kong deepfake firm (Arup) and the M3 MCP 2026-07-28 claims are covered elsewhere or need their own check; not changed here.

## Open questions
- Unverified, not applied: the EU threat of a fine "over 2 billion USD" against Microsoft over Bing (M5; the review says it was a DSA request for information in May 2024); CCPA inflation-adjusted penalties ($2,663 / $7,988) and the CPPA as co-enforcer; ADMT compliance phase-in on 1 January 2027; HIPAA penalty tiers; Knight Capital loss ($440M in the lesson, SEC order says more than $460M per the review); MAI-DxO benchmark conditions; JPMorgan "Codora, 2025" claim (M4).
- Gaps the review raises, not written yet: buying SaaS-native agents vs building (M2), procurement and vendor risk, permission-aware retrieval (document ACLs), day-2 model churn ownership, EU works councils and AI literacy duty in practice, mid-sized-firm shortcuts.
- The review recommends a Sources section in every concept unit; lesson-format.md would need to allow it first.
