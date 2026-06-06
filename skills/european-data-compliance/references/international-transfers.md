# International Transfers

Use this reference when EU or EEA personal data may be accessed, hosted, supported, or processed outside the EEA.

## Official Anchors

- GDPR Regulation (EU) 2016/679, Chapter V: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679
- European Commission standard contractual clauses: https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en
- EDPB international transfers guidance: https://www.edpb.europa.eu/sme-data-protection-guide/international-data-transfers_en

## Transfer Triggers

Flag transfer review when code, config, vendors, or operations indicate:

- cloud hosting, storage, analytics, support, observability, or AI services outside the EEA
- US or other third-country vendors receiving EU personal data
- remote support or admin access from outside the EEA
- backups, logs, telemetry, data warehouses, or subprocessors outside the EEA
- onward transfers by a processor or subprocessor

## Review Questions

- What data categories leave or are accessible from the EEA?
- Which entity exports the data and which entity imports it?
- Is the importer a controller, processor, or subprocessor?
- Is there an adequacy decision, SCC module, binding corporate rules, derogation, or another mechanism?
- Has a transfer impact assessment considered local-law access risks and effective remedies?
- What supplementary measures exist, such as encryption, key control, pseudonymization, access limits, and audit logging?
- Can the product route EU data to EEA-only infrastructure if needed?
- Are support, incident response, and backup paths covered?

## Engineering Controls

- Make region, vendor, and subprocessor decisions explicit in configuration.
- Minimize personal data sent to third-country services.
- Use pseudonymous identifiers where the vendor does not need direct identifiers.
- Keep encryption keys controlled separately where appropriate.
- Log administrative and support access to personal data.
- Document transfer assumptions as open evidence, not compliance conclusions.

## Escalation

Always escalate transfer mechanism selection, SCC sufficiency, transfer impact assessment conclusions, and supplementary-measure adequacy to qualified legal or data-protection review.
