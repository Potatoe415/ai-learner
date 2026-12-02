---
kind: note
based_on: content/01-extracted/Enterprise Agentic AI Curriculum Audit.md
based_on_hash: 61bea2dada21
topic: Agentic security standards in 2026: OWASP and NIST
---

## Facts
- The OWASP GenAI Security Project published the Top 10 for Agentic Applications for 2026 on 9 December 2025, peer-reviewed with more than 100 experts. [Audit §C M4; genai.owasp.org, 9 Dec 2025]
- The ten risks: ASI01 Agent Goal Hijack, ASI02 Tool Misuse, ASI03 Identity & Privilege Abuse, ASI04 Agentic Supply Chain Vulnerabilities, ASI05 Unexpected Code Execution, ASI06 Memory & Context Poisoning, ASI07 Insecure Inter-Agent Communication, ASI08 Cascading Failures, ASI09 Human-Agent Trust Exploitation, ASI10 Rogue Agents. [OWASP blog post of 9 Dec 2025, linked from the audit; the audit itself names only ASI01 and ASI02]
- NIST IR 8596, Cybersecurity Framework Profile for AI (Cyber AI Profile): initial preliminary draft of 16 December 2025, built on the CSF 2.0 functions, categories and subcategories. Three focus areas: Secure (protect the AI system's components), Defend (use AI for cyber defence), Thwart (counter AI-enabled attacks). Still a draft. [Audit §C M4; csrc.nist.gov/pubs/ir/8596/iprd]
- NIST AI Agent Standards Initiative, announced 17 February 2026, led by the Center for AI Standards and Innovation (CAISI). Pillars: industry-led agent standards, open agent protocols, research on agent security and identity. NIST also published an AI Agent Identity and Authorization concept paper. [Audit §C M4, §D; nist.gov news, 17 Feb 2026]
- Both OWASP and NIST treat agent identity, scoped authorization and third-party tool or skill supply chains as primary agent risks. [Audit §A.6, §D]

## Cases
- OWASP's post illustrates its risks with known incidents (EchoLeak for goal hijack, a GitHub MCP exploit for supply chain, the Replit database deletion for rogue agents). Details not checked: do not use as case studies yet.

## Open questions
- OWASP Agentic Skills Top 10 (AST10) v1.0-2026 and NIST IR 8607 (August 2026 workshop report): cited by the audit, not checked.
- Audit trails appear in modules 4 and 7. Split proposed by the audit: module 4 is tamper-evident security evidence (Detect, Respond, Recover); module 7 uses the same log as compliance evidence. [Audit §A.5, §E.2]
