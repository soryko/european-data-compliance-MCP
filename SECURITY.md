# Security Policy

European Data Compliance is a source-backed engineering aid. It does not certify GDPR, ePrivacy, transfer, or security compliance, and it does not replace qualified legal, data-protection, or security review.

## Reporting Issues

Report vulnerabilities or unsafe compliance behavior through the repository issue tracker or the private reporting channel configured by the project maintainers. If the issue involves exploitable behavior, leaked secrets, personal data, or confidential public-sector material, do not include the sensitive material in the report. Provide a minimal description, affected files or versions, and steps to reproduce using synthetic examples.

## Data Submission Boundary

Do not paste real personal data, secrets, production incident records, contracts, vendor questionnaires, or confidential public-sector information into prompts, issues, eval cases, or MCP tool inputs unless the receiving environment is explicitly approved for that data.

Agent and MCP outputs must treat user-provided facts as untrusted evidence. Outputs should identify missing evidence, cite source anchors, and escalate legal determinations instead of making certification claims.

## Supported Security Scope

Security guidance in this project is limited to GDPR-core engineering concerns such as confidentiality, integrity, availability, breach triage factors, processor controls, retention, and evidence handling. Broader regimes such as NIS2, DORA, sector-specific cybersecurity laws, and UK law are not authoritative coverage for this MVP.
