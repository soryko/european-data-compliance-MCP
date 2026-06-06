# European Data Compliance

A small, portable EU/EEA data-compliance helper for AI coding agents.

Use it when you want an agent to slow down and ask the right privacy engineering questions before it ships code that touches personal data, cookies, analytics, vendors, retention, deletion, incidents, or international transfers.

It is not a lawyer. It does not certify that anything is GDPR compliant. It gives engineering triage, missing evidence, source anchors, and escalation points for the people who actually own the decision.

## What It Covers

Current MVP scope:

- GDPR basics: principles, lawful-basis assumptions, transparency, rights, privacy by design, processors, security, breaches, DPIA triggers, and transfers.
- ePrivacy-style tracking surfaces: cookies, local storage, SDKs, pixels, analytics, and consent questions.
- International transfer review prompts: adequacy, SCCs, transfer impact assessments, supplementary measures, subprocessors, and EU-US DPF evidence.

Not in scope yet:

- EU AI Act, Data Act, NIS2, DORA, employment law, sector-specific regimes, and similar later-wave topics.
- UK law, except where UK facts matter as EU/EEA third-country transfer context. This repo does not try to provide UK GDPR, PECR, ICO, or UK public-sector guidance.

## Install

### Codex

```bash
mkdir -p "${CODEX_HOME:-$HOME/.codex}/skills"
cp -R skills/european-data-compliance "${CODEX_HOME:-$HOME/.codex}/skills/"
```

### Claude

```bash
mkdir -p "$HOME/.claude/skills"
cp -R skills/european-data-compliance "$HOME/.claude/skills/"
```

### Codex Plugin

This repo includes `.codex-plugin/plugin.json`, so it can also be used as a local Codex plugin source in environments that support local plugin installs.

The reusable skill lives in `skills/european-data-compliance/`. The plugin wrapper is just an adapter around that same content.

### Cursor Or Other Agents

Add `skills/european-data-compliance/SKILL.md` as a project rule, agent instruction, or prompt attachment.

## Use

Ask your agent to use European Data Compliance when it is:

- reviewing code that collects, stores, logs, analyzes, deletes, exports, or shares personal data
- designing account deletion, DSAR, consent, cookie, analytics, retention, breach, audit, or vendor workflows
- preparing DPIA trigger notes, RoPA starters, breach-factor worksheets, DSAR runbooks, or vendor-review checklists

Expected output: findings first, missing facts, source anchors, remediation ideas, and clear escalation points.

Bad output: “yes, this is GDPR compliant”, “transfer approved”, or a final privacy notice / DPIA / breach notice pretending to be legal advice.

## MCP Server

There is also a local stdio MCP server in `mcp-server/`.

The skill is useful as prompt guidance. The MCP server is for the parts that are better as structured data:

- structured provenance and stable source IDs
- source anchors and freshness status
- required missing-evidence and escalation fields
- no-certification boundaries
- deterministic routing between MVP scope and out-of-scope topics

Run it from the repo root:

```bash
npm --prefix mcp-server start
```

The server reads `sources/registry.yaml`, makes no network calls, and treats pasted text as untrusted evidence.

The MCP contract is intentionally narrow:

- English-language inputs only for v1.
- EU/EEA data-protection engineering triage only.
- Tool outputs include `supportedLanguage`, `jurisdictionScope`, `analysisStatus`, and `sourceAnchors`.
- Unknown sources return `analysisStatus: "source_not_found"` and freshness `status: "unknown"`.
- User-supplied text inputs are size-limited and schema-validated before analysis.
- The server validates registry source IDs, official-source hosts, and review-date ordering at startup.

## Validation

For skill/plugin metadata:

```bash
python3 -m json.tool .codex-plugin/plugin.json
ruby -e 'require "yaml"; YAML.load_file("skills/european-data-compliance/agents/openai.yaml"); puts "yaml ok"'
python3 /Users/soko/.codex/skills/.system/skill-creator/scripts/quick_validate.py skills/european-data-compliance
python3 /Users/soko/.codex/skills/.system/plugin-creator/scripts/validate_plugin.py .
```

For the source registry and deterministic evals:

```bash
python3 scripts/validate_sources.py
python3 evals/run_evals.py
```

For MCP server changes:

```bash
npm --prefix mcp-server test
npm --prefix mcp-server run build
```

The Python validators need PyYAML. The repo declares the Python dependencies in `pyproject.toml`.

For release-ish checks, also run the behavioral prompts in `TESTING.md` against the target agent or MCP integration.

## Why There Is No Scanner

V1 is not an automated compliance scanner on purpose.

Privacy/compliance scanners can create noisy findings or false confidence. This project is more conservative: structured workflows, source anchors, and review checklists that help engineers prepare better evidence for qualified review.
