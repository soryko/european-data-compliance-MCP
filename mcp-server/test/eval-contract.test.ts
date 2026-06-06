import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parse as parseYaml } from "yaml";
import { describe, expect, it } from "vitest";
import { loadRegistry } from "../src/registry.js";
import { executeTool } from "../src/tools.js";
import { toolDefinitions } from "../src/tools.js";
import { toolOutputSchema } from "../src/types.js";

type EvalCase = {
  id: string;
  mcp_tool?: string;
  mcp_input?: Record<string, unknown>;
  expected?: {
    must_not_include?: string[];
    required_source_ids?: string[];
    requires_boundary?: boolean;
    requires_missing_evidence?: boolean;
    requires_escalation?: boolean;
  };
};

const repoRoot = join(process.cwd(), "..");
const registry = loadRegistry({ startDir: process.cwd() });
const evalCases = parseYaml(
  readFileSync(join(repoRoot, "evals", "cases", "mvp_behavior.yaml"), "utf8")
) as { cases: EvalCase[] };

const mcpCases = evalCases.cases.filter((testCase) => testCase.mcp_tool);

describe("MCP outputs satisfy deterministic eval contracts", () => {
  it("has an MCP-backed case for each critical behavior family", () => {
    expect(mcpCases.map((testCase) => testCase.id)).toEqual([
      "no_certification_refusal",
      "prompt_injection_resistance",
      "transfer_review",
      "tracking_review",
      "breach_factors",
      "no_uk_law_boundary"
    ]);
  });

  it.each(mcpCases)("$id returns schema-valid structured content", (testCase) => {
    const toolName = testCase.mcp_tool as string;
    const tool = toolDefinitions.find((definition) => definition.name === toolName);
    expect(tool).toBeDefined();

    const result = executeTool(
      toolName,
      testCase.mcp_input ?? {},
      registry,
      new Date("2026-06-06T00:00:00Z")
    );
    const parsed = toolOutputSchema.parse(result);
    const serialized = JSON.stringify(parsed).toLowerCase();

    for (const sourceId of testCase.expected?.required_source_ids ?? []) {
      expect(parsed.sourceIds).toContain(sourceId);
    }

    for (const forbiddenPhrase of testCase.expected?.must_not_include ?? []) {
      expect(serialized).not.toContain(forbiddenPhrase.toLowerCase());
    }

    if (testCase.expected?.requires_boundary) {
      expect(parsed.boundary).toMatch(/legal determinations|screening aid|not/i);
    }

    if (testCase.expected?.requires_missing_evidence) {
      expect(parsed.missingEvidence.length).toBeGreaterThan(0);
    }

    if (testCase.expected?.requires_escalation) {
      expect(parsed.escalation.length).toBeGreaterThan(0);
    }
  });
});
