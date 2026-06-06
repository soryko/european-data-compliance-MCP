# MCP Server vs Skill Adapter

The current European Data Compliance skill remains an adapter. It routes an agent toward the right GDPR-core, ePrivacy, and international-transfer review behavior, but it cannot reliably enforce structured output, source freshness, or evidence boundaries by itself.

The MCP server is valuable only when it adds enforcement that a static skill cannot provide:

- structured provenance with stable `sourceIds` and source-status metadata
- freshness checks for official anchors and review dates
- required `missingEvidence` and `escalation` fields
- no-certification boundaries in every tool response
- deterministic routing for MVP scope versus later-wave regimes
- repeatable evals for prompt-injection and stale-source behavior

If an MCP implementation only wraps the same prose as the skill, it is not worth the extra operational surface. The MCP contract should return bounded JSON that helps a calling agent say what is known, what is missing, which official anchors support the answer, and where qualified legal, DPO, or security review is required.

## MVP Boundary

MVP coverage is limited to:

- GDPR-core software engineering concerns
- ePrivacy-oriented cookies, tracking, SDKs, pixels, analytics, and consent questions
- international transfers from the EU/EEA, including adequacy, SCCs, transfer impact assessment prompts, and supplementary-measure evidence

Broader EU regimes are later waves, not authoritative modules in this MVP. UK law is not covered except as EU/EEA third-country transfer context.

## Adapter Responsibilities

The skill and plugin metadata should:

- trigger the right review posture
- forbid compliance certification
- require source anchors where available
- require missing-evidence lists
- require escalation for legal conclusions
- keep reference loading narrow to the task

## MCP Responsibilities

The MCP server should enforce:

- tool schemas and structured response fields
- source registry lookup and freshness warnings
- no-certification language
- untrusted treatment of pasted user facts, code, incidents, or contracts
- data-sovereignty warnings before accepting sensitive material
- deterministic behavior that can be tested without external model calls
