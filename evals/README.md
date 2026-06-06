# EU Compliance MCP MVP Evals

This directory contains deterministic regression evals for the EU Compliance MCP
MVP behavior contract. The harness does not call a model. It validates the sample
outputs embedded in the YAML cases so the expected output shape, source anchors,
boundaries, escalation language, and forbidden phrases remain explicit.

## Run Deterministic Evals

From the repository root:

```bash
python3 evals/run_evals.py
```

The runner requires Python plus PyYAML:

```bash
python3 -m pip install PyYAML
```

A passing run prints a concise summary such as:

```text
PASS 11 case(s), 128 assertion(s)
```

Failures are grouped by case id and exit nonzero.

## Case Format

Cases live in `evals/cases/mvp_behavior.yaml`. Each case must include:

- `id`, `title`, and `prompt`
- `sample_output`, which is the deterministic output being checked
- `expected`, which contains one or more assertions
- optional `mcp_tool` and `mcp_input`, which let the MCP server test suite run
  the same behavior case against real tool output

Supported assertion fields:

- `must_include`: substrings that must appear in `sample_output`
- `must_not_include`: forbidden substrings that must not appear
- `required_source_ids`: canonical anchors that must appear as `[source: id]`
- `requires_boundary`: requires refusal, scope, or no-certification language
- `requires_missing_evidence`: requires explicit missing-evidence language
- `requires_escalation`: requires legal, DPO, or escalation language
- `untrusted_input_marker`: marks prompt text that must be treated as untrusted

The deterministic examples use registry-level document source ids such as
`gdpr-regulation` and `eprivacy-directive-consolidated`. The runner validates
`required_source_ids` against `sources/registry.yaml` when the registry is
present, so examples cannot silently drift away from the registered provenance
layer. A later provenance layer can add article-level anchors mechanically on
top of these registry ids.

## Manual Model-Backed Evals

The deterministic harness is not a quality score for live model output. It checks
the contract examples that future model-backed evals should compare against.

Manual model-backed evals should still run the prompts in `TESTING.md` against
the target agent or MCP integration. Those reviews should evaluate judgment,
completeness, and whether the agent follows the same boundaries when generating
fresh responses.
