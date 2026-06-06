# Engineering Patterns

Use these checklists for code review and feature design. They are not legal determinations.

## Code Review Checklist

- Data inventory: list personal-data fields, derived fields, telemetry, logs, identifiers, and third-party payloads.
- Purpose and minimization: remove fields that are not needed for the visible purpose.
- Access control: require authentication and authorization before personal-data reads, exports, updates, or deletes.
- Logging: avoid direct identifiers in logs unless necessary; apply redaction, retention, access limits, and incident controls.
- Storage: identify database, cache, queue, analytics, backups, and object storage locations.
- Retention: enforce lifecycle rules in code or operations; avoid indefinite retention by default.
- Rights: verify access, deletion, rectification, portability, objection, and restriction support where relevant.
- Consent/tracking: block non-essential tracking until consent review is satisfied.
- Vendors: identify processors, subprocessors, data regions, onward transfers, transfer mechanisms, support access, backups, and contract/evidence gaps.
- Security: check encryption, secrets, least privilege, rate limits, audit logs, vulnerability exposure, and breach detection.

## Feature Design Patterns

### Data Collection

- Collect the minimum fields needed for a specific purpose.
- Separate optional data from required data.
- Store purpose and collection context where it affects downstream handling.
- Avoid reusing data for new purposes without review.

### DSAR And Export

- Verify requester identity and authorization.
- Export data in a structured, understandable format.
- Include data from primary stores, logs where appropriate, support tools, and processors when in scope.
- Track request status, deadline, reviewer, evidence, and exceptions.
- Prevent one user from exporting another user's data.

### Deletion

- Make deletion idempotent and auditable.
- Distinguish hard delete, anonymization, account closure, legal hold, fraud/security retention, and financial/tax retention.
- Propagate deletion to processors and subprocessors where required.
- Test partial failure and retry behavior.

### Retention

- Define retention by data category and purpose.
- Implement scheduled deletion or anonymization.
- Exclude legal holds and required security records through explicit exceptions.
- Keep retention configuration reviewable.

### Breach Readiness

- Detect personal-data exposure through logs, alerts, and access monitoring.
- Preserve evidence without spreading exposed data.
- Record incident timeline, awareness time, affected data, affected persons, containment, risk factors, high-risk individual communication factors, and notification decision ownership.
- Surface the 72-hour supervisory-notification assessment window from awareness without drafting legal notices.
- Escalate quickly to security, DPO, legal, and incident-response owners because notification and communication duties may be time-bound.

### International Transfers

- Treat non-EEA hosting, access, support, backups, observability, analytics, AI services, and subprocessors as transfer-review triggers.
- Require evidence for adequacy scope or current EU-US Data Privacy Framework participation before noting either path as a possible mechanism.
- When adequacy or DPF evidence is missing, capture SCC module, TIA, supplementary measures, and unresolved legal/DPO questions as review inputs.
- Do not approve transfers in engineering output; list evidence gaps, controls, and escalation owners.

## Suggested Tests

- Unauthorized user cannot read, export, update, or delete another user's data.
- Deleted accounts no longer appear in active product flows.
- Deletion jobs retry processor failures and report unresolved processors.
- Retention jobs skip legal holds and record deletions.
- Consent withdrawal blocks non-essential scripts and server-side tracking.
- Logs redact or avoid direct identifiers according to policy.
