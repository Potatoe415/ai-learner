---
kind: note
based_on: content/01-extracted/Enterprise Agentic AI Curriculum Audit.md
based_on_hash: 61bea2dada21
topic: Agent protocols in 2026: MCP and A2A
---

## Facts
- MCP published a new specification version on 28 July 2026 (2026-07-28). Checked against the official MCP blog post of that date. [Audit §C M3; blog.modelcontextprotocol.io/posts/2026-07-28]
- The 2026-07-28 core is stateless: the initialize handshake and the Mcp-Session-Id header are gone, each request carries its own version and capabilities, so any server instance behind a load balancer can answer. [Audit §C M3; MCP blog]
- Server-initiated requests (elicitation, sampling, roots) are replaced by Multi Round-Trip Requests: the server answers "input required" and the client retries with the answers. [Audit §C M3; MCP blog]
- Streamable HTTP requests carry Mcp-Method and Mcp-Name headers, so gateways and firewalls can route and filter without parsing the body. [MCP blog]
- Authorization was hardened: issuer validation, credentials bound to the issuer that created them, Dynamic Client Registration deprecated in favour of Client ID Metadata Documents. [Audit §C M3; MCP blog]
- A formal deprecation policy gives at least twelve months. Roots, Sampling and Logging are deprecated; the legacy HTTP+SSE transport is deprecated with a year-long offramp. [Audit §A.3; MCP blog]
- MCP is a project of LF Projects (Linux Foundation). [Audit §C M3; MCP blog footer]
- Agent2Agent (A2A) is an open protocol that lets agents discover, call and delegate tasks to each other across vendors and frameworks. Created by Google, now hosted by the Linux Foundation, positioned as a complement to MCP. [Audit §D; Linux Foundation press release, 9 April 2026]
- A2A 1.0 is its first stable specification: Signed Agent Cards for cryptographic identity, multi-tenancy, updated security flows. More than 150 supporting organisations (about 50 in April 2025); built into Azure AI Foundry, Copilot Studio and Amazon Bedrock AgentCore Runtime. [Audit §C M3, §D; LF press release]
- A2A tasks follow a lifecycle the caller can track, and an external agent's memory and tools stay opaque to the caller. [Audit §D (observability, memory rows)]
- Division of labour: MCP connects an agent to tools and data; A2A connects an agent to other agents. [Audit §E.1]

## Cases
- None new. Knight Capital (2012) stays as the module 3 case: the audit suggests a recent one but names no verified 2025-2026 agent failure. [Audit §C M3]

## Open questions
- The audit mentions AP2 (Agent Payments Protocol) as an A2A extension: not checked.
- Module 3 lab and deliverable were not revised for the 2026-07-28 changes; check them if they teach transports or sessions.
