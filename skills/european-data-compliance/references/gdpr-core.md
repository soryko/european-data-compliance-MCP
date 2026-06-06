# GDPR Core Reference

This reference is engineering guidance only. Verify official sources before making date-sensitive or jurisdiction-specific claims.

## Official Anchors

- GDPR Regulation (EU) 2016/679: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679
- EDPB consent guidance: https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en
- EDPB data breach guidance: https://www.edpb.europa.eu/sme-data-protection-guide/data-breaches_en
- EDPB DPIA resources: https://www.edpb.europa.eu/our-work-tools/our-documents/topic/data-protection-impact-assessment-dpia_en

## Article Map For Engineering

| Topic | GDPR anchor | Engineering review question |
| --- | --- | --- |
| Principles | Article 5 | Is data collection necessary, limited, accurate, retained only as needed, and protected? |
| Lawfulness | Article 6 | What lawful-basis assumption supports each purpose? |
| Special categories | Article 9 | Does the feature infer or process sensitive data? |
| Transparency | Articles 12-14 | Can users understand collection, purposes, recipients, retention, rights, and transfers? |
| Rights | Articles 15-22 | Can the system support access, deletion, rectification, objection, restriction, and portability where applicable? |
| Privacy by design | Article 25 | Are minimization, defaults, isolation, and deletion designed in, not bolted on? |
| Processors | Article 28 | Are vendor roles, instructions, subprocessors, and security commitments documented? |
| Records | Article 30 | Is there enough evidence to maintain processing records? |
| Security | Article 32 | Are confidentiality, integrity, availability, resilience, and recovery controls proportionate? |
| Breach | Articles 33-34 | Can incidents be detected, assessed, documented, and escalated quickly? |
| DPIA | Article 35 | Does high-risk processing require a DPIA workflow? |
| Transfers | Chapter V | Are non-EEA transfers identified and supported by an appropriate mechanism? |

## Review Checklist

- Identify every personal-data field, including identifiers, telemetry, logs, payment references, device IDs, location, behavioral events, and inferred traits.
- Map each field to purpose, lawful-basis assumption, retention period, storage location, recipients, and deletion/export handling.
- Treat special category, children's data, biometric, health, precise location, employment, automated-decision, and large-scale profiling indicators as escalation triggers.
- Verify user-facing transparency and internal evidence are aligned with actual code paths.
- Prefer "missing evidence" over guessing when policy, vendor, or organizational facts are not visible.

## Severity Guide

- Critical: live exposure of secrets or personal data, missing auth on personal data, destructive rights workflow bug, unreviewed high-risk transfer, or breach-handling failure.
- High: unclear lawful-basis assumption, excessive logging, missing retention/deletion, tracking without consent review, processor or transfer facts missing from a production path.
- Medium: weak documentation, incomplete audit trail, excessive internal access, unclear data minimization, missing DSAR edge cases.
- Low: wording, evidence, or maintainability issues that do not directly change processing risk.
