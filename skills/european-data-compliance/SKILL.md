---
name: european-data-compliance
description: Use when reviewing code, designing software features, or preparing evidence-oriented review packets involving EU personal data, GDPR, ePrivacy cookies/tracking, data subject rights, retention, processors, security, breaches, DPIA triggers, or international transfers.
---

# European Data Compliance

## Operating Boundary

Use this skill for GDPR-core engineering guidance, not legal advice. Never certify that a system, feature, policy, vendor, or transfer is "GDPR compliant." Provide source-backed engineering risks, missing facts, remediation options, and legal-review escalation points.

## Workflow

1. Classify the task as one of:
   - **Code review**: inspect data flows, storage, logging, tracking, security, deletion, vendors, and transfers.
   - **Feature design/build**: design privacy-aware collection, use, retention, deletion, access, audit, and consent behavior.
   - **Review-packet preparation**: create evidence-oriented starters such as DPIA trigger notes, RoPA entry starters, DSAR workflows, breach-factor worksheets, or vendor review checklists.
2. Identify the processing context before concluding:
   - data categories, including special category or children's data indicators
   - purpose and lawful-basis assumptions
   - controller, joint controller, processor, or subprocessor role
   - consent or tracking surface, including cookies, SDKs, local storage, pixels, and analytics
   - vendors, subprocessors, hosting region, remote access, and international transfers
   - retention, deletion, DSAR, objection, portability, and restriction handling
   - security controls, access controls, logging, secrets, breach exposure, and DPIA triggers
3. Load only the MVP references needed. Use `sources/registry.yaml` as the source registry when it is present, and do not load broader or future-scope regimes unless the user explicitly asks for them:
   - Core principles, rights, security, breach, DPIA: `references/gdpr-core.md`
   - Cookies, local storage, analytics, tracking pixels, SDK consent: `references/eprivacy-cookies.md`
   - Non-EEA hosting, US vendors, remote access, SCCs, TIAs: `references/international-transfers.md`
   - Engineering review/build checklists: `references/engineering-patterns.md`
   - Draft artifacts and output templates: `references/artifact-templates.md`
4. Re-check official sources for date-sensitive legal claims, especially before stating current deadlines, guidance status, adequacy decisions, EU-US Data Privacy Framework status, SCC practice, or supervisory-authority positions.

## Output Contract

For reviews, put findings first:

```text
Findings
- [Severity] Title: concrete risk, affected data flow, source anchor, remediation, missing evidence, escalation needed.

Assumptions
- Facts assumed because they were not visible in the code or prompt.

Evidence Needed
- Specific questions for product, legal, security, data protection, or vendor owners.

No-Certification Boundary
- State that this is engineering guidance, not a legal compliance determination.
```

For feature designs, include a data-flow summary, controls, failure modes, tests, and open legal/product questions. For review packets, use placeholders for missing facts and include legal-review language from `artifact-templates.md`.

## Red Lines

- Do not answer "yes, this is GDPR compliant."
- Do not draft a final privacy notice, DPA, SCC, DPIA conclusion, or breach notification as legal advice.
- Do not treat lack of visible code issues as compliance approval.
- Do not ignore member-state ePrivacy differences, sector rules, employment context, children's data, special categories, or cross-border transfer facts.
- Do not invent source status. If unsure, direct the agent to verify the official source.
