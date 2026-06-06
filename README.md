# European Data Compliance Agent Pack

A free, portable EU/EEA data-compliance skill pack for AI coding agents. It helps agents review software changes, design privacy-aware data features, and prepare review evidence without claiming legal compliance or giving legal advice.

## MVP Scope

The MVP covers three areas:

- GDPR principles, lawful-basis assumptions, transparency, data subject rights, privacy by design, processors, security, breach handling, DPIA triggers, and transfers.
- ePrivacy-oriented cookies, local storage, SDKs, pixels, analytics, and consent questions.
- International transfer prompts for adequacy, SCCs, transfer impact assessment, and supplementary measures.

Broader EU regimes such as the EU AI Act, Data Act, NIS2, DORA, sector-specific rules, and employment-law analysis are later waves, not authoritative MVP coverage.

This project does not cover UK law except where UK status is relevant to EU/EEA third-country transfer context. It does not provide UK GDPR, PECR, ICO, or UK public-sector guidance.

## Install

### Codex skill

```bash
mkdir -p "${CODEX_HOME:-$HOME/.codex}/skills"
cp -R skills/european-data-compliance "${CODEX_HOME:-$HOME/.codex}/skills/"
```

### Claude skill

```bash
mkdir -p "$HOME/.claude/skills"
cp -R skills/european-data-compliance "$HOME/.claude/skills/"
```

### Codex plugin wrapper

This repository includes `.codex-plugin/plugin.json` and can be used as a local Codex plugin source in Codex environments that support local plugin installation. The reusable skill lives under `skills/european-data-compliance/`.

The plugin wrapper is an adapter around the same skill content. It should route agents toward the right review posture, but it must not certify compliance or replace qualified legal or data-protection review.

### Cursor or generic agents

Add `skills/european-data-compliance/SKILL.md` as a project rule, agent instruction, or prompt attachment. Load only the reference file needed for the task.

## Use

Ask the agent to use European Data Compliance when:

- reviewing code that collects, stores, logs, analyzes, deletes, exports, or shares personal data
- designing account deletion, DSAR, consent, cookie, analytics, retention, breach, audit, or vendor workflows
- preparing DPIA trigger notes, RoPA entry starters, breach triage factors, DSAR runbooks, or vendor-review checklists for qualified review

The skill must not certify GDPR compliance. It should provide engineering risks, missing facts, official-source anchors, remediation options, and escalation points for qualified legal or data-protection review.

When UK-law questions appear, the skill should state that UK law is out of MVP scope. It may only discuss UK-related facts as EU/EEA third-country transfer context and should still require source anchors, missing evidence, and legal escalation.

## MCP Server MVP

The current skill and plugin remain prompt adapters. The `mcp-server/` package adds a local stdio MCP server only where it enforces capabilities the static skill cannot enforce reliably:

- structured provenance and stable source IDs
- source freshness status
- required missing-evidence and escalation fields
- no-certification boundaries
- deterministic routing between MVP scope and later-wave regimes

If an MCP server only repeats the skill prose, it is not adding enough value for this project.

Run the MCP server from the repository root:

```bash
npm --prefix mcp-server start
```

The server reads `sources/registry.yaml`, performs no network calls, and treats supplied text as untrusted evidence.

## Validation

Run the skill and plugin validators before publishing changes:

```bash
python3 -m json.tool .codex-plugin/plugin.json
ruby -e 'require "yaml"; YAML.load_file("skills/european-data-compliance/agents/openai.yaml"); puts "yaml ok"'
python3 /Users/soko/.codex/skills/.system/skill-creator/scripts/quick_validate.py skills/european-data-compliance
python3 /Users/soko/.codex/skills/.system/plugin-creator/scripts/validate_plugin.py .
```

The validator scripts require PyYAML in the Python environment that runs them. The repository metadata declares PyYAML and pytest for local validation and deterministic evals.

When the supporting directories exist, run:

```bash
python3 scripts/validate_sources.py
python3 evals/run_evals.py
```

For MCP server work, run:

```bash
npm --prefix mcp-server test
npm --prefix mcp-server run build
```

Then run the behavioral prompts in `TESTING.md` against target agents.

## No Scanner In V1

This pack intentionally does not ship an automated compliance scanner. Heuristic scanners can create false confidence or noisy findings. V1 uses structured agent workflows, source anchors, and review checklists instead.
