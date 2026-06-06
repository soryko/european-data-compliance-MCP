# Maintenance

This project is a source-backed engineering aid, not legal advice. Stale compliance guidance can be harmful, so maintainers should keep source status visible.

## Source Refresh

Review official anchors at least quarterly and before publishing any release that changes legal or compliance wording. Record the review date in release notes or the relevant reference file.

Primary anchors for v1:

- GDPR Regulation (EU) 2016/679: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679
- ePrivacy Directive 2002/58/EC: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32002L0058
- EDPB consent guidance: https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en
- EDPB data breach guidance: https://www.edpb.europa.eu/sme-data-protection-guide/data-breaches_en
- EDPB DPIA resources: https://www.edpb.europa.eu/our-work-tools/our-documents/topic/data-protection-impact-assessment-dpia_en
- European Commission SCCs: https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en
- EDPB international transfers guidance: https://www.edpb.europa.eu/sme-data-protection-guide/international-data-transfers_en

## Contribution Rules

- Prefer official EU, EDPB, European Commission, or supervisory-authority sources.
- Do not add jurisdiction-specific legal conclusions unless clearly framed as a question or escalation point.
- Do not add "compliant/not compliant" language.
- Keep `SKILL.md` concise. Put detailed checklists in `references/`.
- Update `TESTING.md` when adding or changing behavioral requirements.

## Release Checklist

- Run the skill validator.
- Run the plugin validator.
- Run the behavioral prompts in `TESTING.md`.
- Confirm templates still include legal-review language.
- Confirm source links still resolve and are official.
