# International Transfers

Use this reference when EU or EEA personal data may be accessed, hosted, supported, or processed outside the EEA.

## Official Anchors

- GDPR Regulation (EU) 2016/679, Chapter V: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679
- European Commission standard contractual clauses: https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en
- European Commission adequacy decisions: https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en
- European Commission EU-US Data Privacy Framework status: https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/eu-us-data-transfers_en
- EDPB supplementary-measures recommendations: https://www.edpb.europa.eu/our-work-tools/our-documents/recommendations/recommendations-012020-measures-supplement-transfer_en

## Transfer Triggers

Flag transfer review when code, config, vendors, or operations indicate:

- cloud hosting, storage, analytics, support, observability, or AI services outside the EEA
- US or other third-country vendors receiving EU personal data
- remote support or admin access from outside the EEA
- backups, logs, telemetry, data warehouses, support tooling, or subprocessors outside the EEA
- onward transfers by a processor or subprocessor

## Review Questions

- What data categories leave or are accessible from the EEA?
- Which entity exports the data and which entity imports it?
- Is the importer a controller, processor, or subprocessor?
- Is there a current adequacy decision for the destination and transfer scope?
- For EU-US transfers that may rely on the Data Privacy Framework, is there current evidence that the specific importing organization participates in the relevant DPF program and that the transfer fits the covered scope?
- If adequacy or DPF participation cannot be verified, which SCC module, binding corporate rules, derogation, or other mechanism is proposed for legal review?
- Has a transfer impact assessment considered local-law access risks, effective remedies, onward transfers, support access, backup locations, and telemetry/logging paths?
- What supplementary measures exist, such as encryption, key control, pseudonymization, access limits, and audit logging?
- Can the product route EU data to EEA-only infrastructure if needed?
- Are support, incident response, disaster recovery, backup restore, and subprocessor paths covered?

## Engineering Controls

- Make region, vendor, and subprocessor decisions explicit in configuration.
- Minimize personal data sent to third-country services.
- Use pseudonymous identifiers where the vendor does not need direct identifiers.
- Keep encryption keys controlled separately where appropriate.
- Log administrative and support access to personal data.
- Inventory onward transfer, remote support, backup, restore, data warehouse, observability, and incident-response routes.
- Store transfer mechanism, DPF participation evidence, SCC module, TIA owner, review date, and open issues as evidence fields rather than conclusions.
- Document transfer assumptions as open evidence, not compliance conclusions.

## Do Not Approve Transfers

Engineering review can identify missing evidence, risky flows, and controls to implement, but it must not approve an international transfer or state that a mechanism is sufficient. If adequacy, DPF participation, SCCs, TIAs, supplementary measures, or onward-transfer facts are unclear, mark them as unresolved evidence and escalate.

## Escalation

Always escalate transfer mechanism selection, adequacy scope, DPF participation reliance, SCC sufficiency, transfer impact assessment conclusions, onward-transfer coverage, and supplementary-measure adequacy to qualified legal, DPO, or data-protection review.
