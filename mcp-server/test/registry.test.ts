import { mkdtempSync, mkdirSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  loadRegistry,
  resolveSourceFreshness,
  type Registry
} from "../src/registry.js";

const originalCwd = process.cwd();
const tempRoots: string[] = [];

function createTempRepo(registryYaml: string): string {
  const root = mkdtempSync(join(tmpdir(), "edc-registry-"));
  tempRoots.push(root);
  mkdirSync(join(root, "sources"), { recursive: true });
  mkdirSync(join(root, "mcp-server"), { recursive: true });
  writeFileSync(join(root, "sources", "registry.yaml"), registryYaml, "utf8");
  return root;
}

const registryFixture = `
sources:
  - id: gdpr-core
    title: GDPR Core
    regime: GDPR
    official_url: https://eur-lex.europa.eu/eli/reg/2016/679/oj
    status: current
    last_reviewed: "2026-05-01"
    next_review_due: "2026-07-01"
    owner: privacy
    notes: Core data protection framework
    celex_id: "32016R0679"
  - id: eprivacy-cookies
    title: ePrivacy Cookie Rules
    regime: ePrivacy
    official_url: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32002L0058
    status: current
    last_reviewed: "2026-04-15"
    next_review_due: "2026-05-15"
    owner: privacy
    notes: Cookie and direct marketing rules
`;

afterEach(() => {
  process.chdir(originalCwd);
  for (const root of tempRoots.splice(0)) {
    rmSync(root, { recursive: true, force: true });
  }
});

describe("registry loading", () => {
  it("loads sources/registry.yaml from the repository root", () => {
    const repo = createTempRepo(registryFixture);
    process.chdir(repo);

    const registry = loadRegistry();

    expect(registry.sources).toHaveLength(2);
    expect(registry.sources[0]).toMatchObject({
      id: "gdpr-core",
      regime: "GDPR",
      celex_id: "32016R0679"
    });
  });

  it("loads sources/registry.yaml when executed from mcp-server", () => {
    const repo = createTempRepo(registryFixture);
    process.chdir(join(repo, "mcp-server"));

    const registry = loadRegistry();

    expect(registry.registryPath).toBe(realpathSync(join(repo, "sources", "registry.yaml")));
    expect(registry.repoRoot).toBe(realpathSync(repo));
  });

  it("computes fresh and overdue source freshness deterministically", () => {
    const registry: Registry = {
      repoRoot: "/tmp/repo",
      registryPath: "/tmp/repo/sources/registry.yaml",
      sources: [
        {
          id: "fresh-source",
          title: "Fresh Source",
          regime: "GDPR",
          official_url: "https://example.test/fresh",
          status: "current",
          last_reviewed: "2026-05-01",
          next_review_due: "2026-07-01",
          owner: "privacy",
          notes: "Fresh"
        },
        {
          id: "overdue-source",
          title: "Overdue Source",
          regime: "ePrivacy",
          official_url: "https://example.test/overdue",
          status: "current",
          last_reviewed: "2026-04-01",
          next_review_due: "2026-05-01",
          owner: "privacy",
          notes: "Overdue"
        }
      ]
    };

    const freshness = resolveSourceFreshness(registry.sources, new Date("2026-06-06T00:00:00Z"));

    expect(freshness).toEqual({
      asOf: "2026-06-06",
      status: "overdue",
      overdueSourceIds: ["overdue-source"],
      staleSourceIds: [],
      nextReviewDue: "2026-05-01"
    });
  });
});
