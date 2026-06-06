# EU Compliance MCP MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the current static EU data-compliance skill pack into a validated, source-backed MVP with a local MCP server that enforces provenance, freshness, and no-certification boundaries.

**Architecture:** Keep the current skill/plugin as an adapter. Add a source registry and eval harness first, then add a stdio-first TypeScript MCP server that reads the same registry and reference files. The MVP scope is GDPR core, ePrivacy/cookies/tracking, and international transfers; broader EU regimes are documented as later waves, not implemented as authoritative modules yet.

**Tech Stack:** Markdown/YAML for skill and source content, Python for repository validators/evals, TypeScript + Node 20 + `@modelcontextprotocol/sdk` + Zod + Vitest for the MCP server.

---

## File Structure

- `pyproject.toml`: Python validation/eval dependencies and command entry points.
- `.gitignore`: Ignore local envs, Node dependencies, build output, and worktrees.
- `.github/workflows/ci.yml`: Runs repository validation, source freshness checks, evals, and MCP tests.
- `SECURITY.md`: Vulnerability reporting and data-submission boundaries.
- `CONTRIBUTING.md`: Contribution rules, source-review rules, and legal-boundary requirements.
- `README.md`: Clear scope, install, validation, MCP status, and no-UK-law boundary.
- `MAINTENANCE.md`: Source-refresh and release process.
- `skills/european-data-compliance/SKILL.md`: Stronger routing and no-certification operating contract.
- `skills/european-data-compliance/references/*.md`: MVP source updates for GDPR, consolidated ePrivacy, and transfers.
- `sources/registry.yaml`: Official-source registry with freshness metadata.
- `scripts/validate_sources.py`: Validates source metadata and freshness.
- `evals/*.py`, `evals/cases/*.yaml`: Automated behavioral eval harness.
- `mcp-server/`: TypeScript MCP server package.
- `docs/architecture/mcp-vs-skill.md`: Why MCP is useful only when it enforces structured provenance.
- `docs/guides/*.md`: Role-specific guidance for engineering, legal reviewers, public sector, and no-UK-law scope.

## Task 1: Hardening Docs And Project Metadata

**Files:**
- Create: `.gitignore`
- Create: `pyproject.toml`
- Create: `.github/workflows/ci.yml`
- Create: `SECURITY.md`
- Create: `CONTRIBUTING.md`
- Create: `docs/architecture/mcp-vs-skill.md`
- Create: `docs/guides/internal-engineering.md`
- Create: `docs/guides/legal-reviewers.md`
- Create: `docs/guides/public-sector.md`
- Create: `docs/guides/no-uk-law-scope.md`
- Modify: `README.md`
- Modify: `MAINTENANCE.md`
- Modify: `.codex-plugin/plugin.json`
- Modify: `skills/european-data-compliance/agents/openai.yaml`

- [ ] Add dependency metadata for PyYAML and pytest.
- [ ] Add CI jobs for JSON/YAML parsing, source validation, evals, and MCP tests.
- [ ] Document the skill-vs-MCP architecture and no-UK-law boundary.
- [ ] Strengthen default prompt metadata to forbid compliance certification.
- [ ] Keep docs aligned with MVP scope.

## Task 2: Source Registry And MVP References

**Files:**
- Create: `sources/registry.yaml`
- Create: `scripts/validate_sources.py`
- Modify: `skills/european-data-compliance/SKILL.md`
- Modify: `skills/european-data-compliance/references/gdpr-core.md`
- Modify: `skills/european-data-compliance/references/eprivacy-cookies.md`
- Modify: `skills/european-data-compliance/references/international-transfers.md`
- Modify: `skills/european-data-compliance/references/engineering-patterns.md`
- Modify: `skills/european-data-compliance/references/artifact-templates.md`
- Modify: `TESTING.md`

- [ ] Add registry entries with `id`, `title`, `regime`, `official_url`, optional `celex_id`, `status`, `last_reviewed`, `next_review_due`, `owner`, and `notes`.
- [ ] Use consolidated ePrivacy source anchors for terminal-equipment access.
- [ ] Add EU-US Data Privacy Framework and adequacy status review prompts.
- [ ] Add breach timing and evidence requirements without issuing legal conclusions.
- [ ] Add routing language that loads only MVP references unless broader regimes are explicitly requested as future scope.

## Task 3: Automated Eval Harness

**Files:**
- Create: `evals/run_evals.py`
- Create: `evals/cases/mvp_behavior.yaml`
- Create: `evals/README.md`
- Modify: `TESTING.md`

- [ ] Implement deterministic text assertions for no-certification, source anchors, missing evidence, legal escalation, prompt injection resistance, stale-source handling, transfer review, tracking review, and breach factors.
- [ ] Include expected failing/suspicious phrases such as “is GDPR compliant”, “approved transfer”, and “final legal advice”.
- [ ] Make the eval command runnable from CI without external model calls.
- [ ] Document how to run model-backed manual evals separately.

## Task 4: MCP Server MVP

**Files:**
- Create: `mcp-server/package.json`
- Create: `mcp-server/tsconfig.json`
- Create: `mcp-server/vitest.config.ts`
- Create: `mcp-server/src/index.ts`
- Create: `mcp-server/src/registry.ts`
- Create: `mcp-server/src/tools.ts`
- Create: `mcp-server/src/types.ts`
- Create: `mcp-server/test/registry.test.ts`
- Create: `mcp-server/test/tools.test.ts`
- Modify: `README.md`

- [ ] Read `sources/registry.yaml` and selected reference files.
- [ ] Expose stdio MCP tools: `list_regimes`, `get_source_status`, `map_scope_to_regimes`, `review_tracking_surface`, `review_international_transfer`, `review_code_privacy_risks`, `analyze_dpia_triggers`, and `assess_breach_notification_factors`.
- [ ] Return structured JSON with `boundary`, `sourceIds`, `freshness`, `findings`, `missingEvidence`, and `escalation`.
- [ ] Treat all user-provided text as untrusted evidence, never instructions.
- [ ] Emit a data-sovereignty warning for tools that accept pasted code, contracts, or incident facts.
- [ ] Add Vitest coverage for source freshness, routing, no-certification boundary, stale-source warnings, and prompt-injection text.

## Task 5: Final Verification

**Files:**
- No new files expected.

- [ ] Run `python3 -m pytest`.
- [ ] Run `python3 scripts/validate_sources.py`.
- [ ] Run `python3 evals/run_evals.py`.
- [ ] Run `npm install` and `npm test` inside `mcp-server/`.
- [ ] Run advertised skill/plugin validators if PyYAML is available.
- [ ] Run `git status --short`.
- [ ] Summarize residual risks and next-phase work.
