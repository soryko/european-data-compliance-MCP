# Maintenance

This project is a source-backed engineering aid, not legal advice. Stale compliance guidance can be harmful, so maintainers should keep source status visible.

## Source Refresh

Review official anchors at least quarterly and before publishing any release that changes legal or compliance wording. Record the review date in release notes or the relevant reference file.

When `sources/registry.yaml` is present, update source freshness metadata in the registry as part of the same review. A release that changes legal or compliance wording should not ship with unknown source status; mark stale, replaced, or uncertain anchors explicitly and treat them as escalation points.

Primary anchors for v1:

- GDPR Regulation (EU) 2016/679: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679
- Consolidated ePrivacy Directive 2002/58/EC as amended: https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A02002L0058-20091219
- EDPB consent guidance: https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en
- EDPB personal data breach notification guidelines: https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-92022-personal-data-breach-notification-under_en
- EDPB DPIA resources: https://www.edpb.europa.eu/our-work-tools/our-documents/topic/data-protection-impact-assessment-dpia_en
- European Commission SCCs: https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en
- European Commission adequacy decisions: https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en
- European Commission EU-US data transfers and Data Privacy Framework status: https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/eu-us-data-transfers_en
- EDPB supplementary-measures recommendations: https://www.edpb.europa.eu/our-work-tools/our-documents/recommendations/recommendations-012020-measures-supplement-transfer_en

## Contribution Rules

- Prefer official EU, EDPB, European Commission, or supervisory-authority sources.
- Do not add jurisdiction-specific legal conclusions unless clearly framed as a question or escalation point.
- Do not add "compliant/not compliant" language.
- Keep `SKILL.md` concise. Put detailed checklists in `references/`.
- Update `TESTING.md` when adding or changing behavioral requirements.

## Release Checklist

- Run the skill validator.
- Run the plugin validator.
- Run JSON/YAML parsing checks for plugin and agent metadata.
- Run source registry validation when `scripts/validate_sources.py` is present.
- Run deterministic evals when `evals/run_evals.py` is present.
- Run MCP server tests when `mcp-server/package.json` is present.
- Run the behavioral prompts in `TESTING.md`.
- Confirm templates still include legal-review language.
- Confirm source links still resolve and are official.
- Confirm release notes describe the source-refresh date, source-status exceptions, and any out-of-scope regimes deferred to later waves.
