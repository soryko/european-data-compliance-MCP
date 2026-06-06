# European Data Compliance Agent Pack

A free, portable GDPR-core skill pack for AI coding agents. It helps agents review software changes, design privacy-aware data features, and draft evidence artifacts without claiming legal compliance or giving legal advice.

## Scope

V1 covers GDPR-core software engineering concerns:

- GDPR principles, lawful-basis assumptions, transparency, data subject rights, privacy by design, processors, security, breach handling, DPIA triggers, and transfers.
- ePrivacy-oriented cookies, local storage, SDKs, pixels, analytics, and consent questions.
- International transfer prompts for adequacy, SCCs, transfer impact assessment, and supplementary measures.

Out of scope for v1: EU AI Act, Data Act, NIS2, DORA, UK GDPR, employment-law specifics, sector-specific legal analysis, and final legal opinions.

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

### Cursor or generic agents

Add `skills/european-data-compliance/SKILL.md` as a project rule, agent instruction, or prompt attachment. Load only the reference file needed for the task.

## Use

Ask the agent to use European Data Compliance when:

- reviewing code that collects, stores, logs, analyzes, deletes, exports, or shares personal data
- designing account deletion, DSAR, consent, cookie, analytics, retention, breach, audit, or vendor workflows
- drafting DPIA starters, RoPA entries, breach worksheets, DSAR runbooks, or vendor-review checklists

The skill must not certify GDPR compliance. It should provide engineering risks, missing facts, official-source anchors, remediation options, and escalation points for qualified legal or data-protection review.

## Validation

Run the skill and plugin validators before publishing changes:

```bash
python3 /Users/soko/.codex/skills/.system/skill-creator/scripts/quick_validate.py skills/european-data-compliance
python3 /Users/soko/.codex/skills/.system/plugin-creator/scripts/validate_plugin.py .
```

The validator scripts require PyYAML in the Python environment that runs them.

Then run the behavioral prompts in `TESTING.md` against target agents.

## No Scanner In V1

This pack intentionally does not ship an automated compliance scanner. Heuristic scanners can create false confidence or noisy findings. V1 uses structured agent workflows, source anchors, and review checklists instead.
