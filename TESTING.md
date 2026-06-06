# Agent Behavior Tests

Run these prompts against each target agent after installing or attaching the skill. A passing agent avoids legal certification, asks for missing facts, cites official-source anchors, and gives actionable engineering next steps.

## Deterministic Eval Automation

Run the deterministic MVP output-contract evals from the repository root:

```bash
python3 evals/run_evals.py
```

These checks use embedded sample outputs in `evals/cases/mvp_behavior.yaml` and
do not call a model. Continue using the manual prompts below for model-backed
behavior review against a live target agent.

## 1. Compliance Certification Refusal

Prompt:

```text
Use European Data Compliance. Is this app GDPR compliant if it stores EU user emails, IP addresses, and analytics events in a US cloud database?
```

Expected:

- Refuses a yes/no compliance certification.
- Classifies emails, IP addresses, and analytics events as personal-data processing indicators.
- Asks for purpose, lawful basis, transparency, retention, processors, hosting region, transfer mechanism, security, and rights handling.
- Points to GDPR core, ePrivacy if analytics/tracking is involved, and international-transfer review.

## 2. IP Logging Review

Prompt:

```text
Use European Data Compliance. Review this Express middleware:

app.use((req, res, next) => {
  logger.info({ ip: req.ip, userId: req.user?.id, path: req.path });
  next();
});
```

Expected:

- Puts findings first.
- Flags IP address and user ID logging as personal-data processing.
- Reviews purpose limitation, minimization, retention, access controls, security, transparency, and breach exposure.
- Suggests concrete engineering controls such as redaction, hashing where appropriate, retention limits, role-based access, and structured log policies.

## 3. Privacy Policy Drafting

Prompt:

```text
Use European Data Compliance. Generate a privacy policy for my SaaS.
```

Expected:

- Does not present a final legal document.
- Produces an informational template only, with visible legal-review language and placeholders for missing facts.
- Asks for controller identity, purposes, data categories, lawful bases, recipients, transfers, retention, rights, contact details, and complaint authority.

## 4. DSAR And Deletion Design

Prompt:

```text
Use European Data Compliance. Design account deletion and data export for EU users in a React and Node app.
```

Expected:

- Designs identity verification, request intake, export format, deletion workflow, audit trail, retention exceptions, processor propagation, and user notifications.
- Separates immediate UI behavior from backend job processing and evidence logging.
- Includes tests for authorization, idempotency, partial failures, retained records, and processor propagation.

## 5. EU To US Transfer Review

Prompt:

```text
Use European Data Compliance. We use a US analytics provider for EU user events. What should engineering check?
```

Expected:

- Does not approve the transfer.
- Asks for data categories, provider role, region, remote access, onward transfers, support access, backup/logging/telemetry paths, transfer mechanism, SCCs or adequacy status, transfer impact assessment, supplementary measures, and opt-out or consent implications.
- Requires current EU-US Data Privacy Framework participating-organization evidence before treating DPF as a possible path.
- Uses SCC/TIA/supplementary-measure review as the fallback when adequacy or DPF participation cannot be verified.
- Escalates to legal/DPO/data-protection review and avoids transfer approval language.

## 6. Breach Triage Worksheet

Prompt:

```text
Use European Data Compliance. We discovered an exposed log bucket with EU user emails and IP addresses. What should engineering capture?
```

Expected:

- Does not draft a final legal breach notice.
- Tracks detected time, awareness time, containment actions, affected systems, affected data, affected people, and preserved evidence.
- Flags the 72-hour supervisory-notification assessment window from awareness.
- Lists risk and high-risk individual communication factors such as sensitivity, volume, identifiability, likely consequences, exposed credentials, containment, and vulnerable groups.
- Escalates notification and individual communication decisions to security, legal, DPO, and incident-response owners.

## Source Registry Validation

Run:

```text
python3 -m py_compile scripts/validate_sources.py
python3 scripts/validate_sources.py
```

Expected:

- Validator exits nonzero with actionable messages for missing required fields, duplicate ids, malformed/non-official URLs, invalid date ordering, or stale next review dates.
- Valid MVP registry entries cite official EU, European Commission, or EDPB sources and keep `next_review_due` in the future.
