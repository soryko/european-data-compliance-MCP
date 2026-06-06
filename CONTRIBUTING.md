# Contributing

Contributions are welcome when they keep the project source-backed, bounded, and useful for engineering review.

## MVP Scope

The MVP covers GDPR core, ePrivacy/cookies/tracking, and international transfers. Broader EU regimes such as the EU AI Act, Data Act, NIS2, DORA, sector-specific rules, and employment-law analysis belong in later waves unless they are clearly marked as non-authoritative context.

This project does not cover UK law except where UK status is relevant to EU/EEA third-country transfer analysis. Do not add UK GDPR, PECR, ICO, or UK public-sector guidance as authoritative scope for the MVP.

## Source Rules

- Prefer official EU, EDPB, European Commission, or supervisory-authority sources.
- Add or update source anchors when legal or compliance wording changes.
- Keep source dates and freshness metadata visible when `sources/registry.yaml` is present.
- Treat stale, missing, or conflicting evidence as an escalation point, not as a reason to guess.

## Output Boundaries

Project prompts, docs, evals, and MCP responses must not say that software is "GDPR compliant", "approved", "certified", or equivalent. Use engineering-risk language instead:

- what evidence is present
- what evidence is missing
- which source anchors apply
- what remediation options are available
- what needs legal, DPO, or security review

## Validation

Before opening a pull request, run the smallest relevant checks for the files changed. For metadata-only changes, run:

```bash
python3 -m json.tool .codex-plugin/plugin.json
ruby -e 'require "yaml"; YAML.load_file("skills/european-data-compliance/agents/openai.yaml"); puts "yaml ok"'
```

When the supporting directories exist, also run:

```bash
python3 -m compileall scripts evals
python3 scripts/validate_sources.py
python3 evals/run_evals.py
```

For MCP server changes, run the package tests from `mcp-server/`.
