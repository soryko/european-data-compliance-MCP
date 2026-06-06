# Internal Engineering Guide

Use European Data Compliance for engineering review of software that collects, stores, logs, analyzes, exports, deletes, or shares personal data.

The MVP scope is GDPR core, ePrivacy/cookies/tracking, and international transfers. Treat EU AI Act, Data Act, NIS2, DORA, sector-specific, employment-law, and UK-law questions as out of scope unless they are explicitly framed as later-wave context.

## Review Posture

Do not ask the agent or MCP server to certify compliance. Ask for:

- engineering risks
- missing evidence
- source anchors
- implementation options
- escalation points for legal, DPO, security, procurement, or vendor review

For code review, provide synthetic examples where possible. Avoid pasting production personal data, secrets, incident records, contracts, or confidential public-sector material unless the environment is approved for that data.

## Evidence Checklist

Useful engineering evidence includes:

- data categories and purposes
- lawful-basis assumptions supplied by the business or legal reviewer
- retention and deletion behavior
- user-facing transparency surfaces
- processor, subprocessor, and transfer details
- logging, telemetry, SDK, cookie, and pixel behavior
- access controls, encryption, audit logging, and incident runbooks
- DSAR, deletion, export, objection, and consent flows

Missing evidence should remain visible in the output. Do not convert missing facts into positive conclusions.

## MCP Use

Use the MCP server when structured provenance, freshness status, and no-certification boundaries matter. Use the static skill when a lightweight prompt adapter is enough.
