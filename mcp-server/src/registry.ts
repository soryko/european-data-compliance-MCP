import { existsSync, readFileSync } from "node:fs";
import { dirname, join, parse, resolve } from "node:path";
import { parse as parseYaml } from "yaml";
import {
  type FreshnessSummary,
  type Registry,
  registryFileSchema,
  type SourceRecord
} from "./types.js";

export type { Registry, SourceRecord } from "./types.js";

export interface LoadRegistryOptions {
  startDir?: string;
}

const registryRelativePath = join("sources", "registry.yaml");
const officialSourceHosts = new Set([
  "commission.europa.eu",
  "edpb.europa.eu",
  "eur-lex.europa.eu",
  "www.edpb.europa.eu"
]);

export function loadRegistry(options: LoadRegistryOptions = {}): Registry {
  const startDir = resolve(options.startDir ?? process.cwd());
  const registryPath = findRegistryPath(startDir);

  if (!registryPath) {
    throw new Error(
      `Unable to find ${registryRelativePath} from ${startDir}. Run from the repository root or mcp-server/.`
    );
  }

  const registryText = readFileSync(registryPath, "utf8");
  let rawRegistry: unknown;
  try {
    rawRegistry = parseYaml(registryText);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`Invalid YAML in ${registryPath}: ${message}`);
  }

  const parsedResult = registryFileSchema.safeParse(rawRegistry);
  if (!parsedResult.success) {
    throw new Error(`Invalid registry schema in ${registryPath}: ${parsedResult.error.message}`);
  }
  const parsed = parsedResult.data;
  validateRegistryRecords(parsed.sources, registryPath);

  return {
    repoRoot: dirname(dirname(registryPath)),
    registryPath,
    sources: parsed.sources
  };
}

export function findRegistryPath(startDir: string): string | null {
  let current = resolve(startDir);
  const { root } = parse(current);

  while (true) {
    const candidate = join(current, registryRelativePath);
    if (existsSync(candidate)) {
      return candidate;
    }

    if (current === root) {
      return null;
    }
    current = dirname(current);
  }
}

export function resolveSourceFreshness(
  sources: SourceRecord[],
  asOf: Date = new Date()
): FreshnessSummary {
  const asOfDate = toDateOnly(asOf);
  if (sources.length === 0) {
    return {
      asOf: asOfDate,
      status: "unknown",
      overdueSourceIds: [],
      staleSourceIds: [],
      nextReviewDue: null
    };
  }

  const overdueSourceIds = sources
    .filter((source) => normalizeDate(source.next_review_due) < asOfDate)
    .map((source) => source.id);
  const staleSourceIds = sources
    .filter((source) => isStaleStatus(source.status))
    .map((source) => source.id);
  const nextReviewDue = sources
    .map((source) => normalizeDate(source.next_review_due))
    .sort()[0] ?? null;

  return {
    asOf: asOfDate,
    status: overdueSourceIds.length > 0 ? "overdue" : staleSourceIds.length > 0 ? "stale" : "fresh",
    overdueSourceIds,
    staleSourceIds,
    nextReviewDue
  };
}

function isStaleStatus(status: string): boolean {
  const normalized = status.toLowerCase();
  return ["deprecated", "superseded", "retired", "withdrawn", "outdated"].some((stale) =>
    normalized.includes(stale)
  );
}

export function selectSources(registry: Registry, sourceIds: string[]): SourceRecord[] {
  const wanted = new Set(sourceIds);
  return registry.sources.filter((source) => wanted.has(source.id));
}

function validateRegistryRecords(sources: SourceRecord[], registryPath: string): void {
  const errors: string[] = [];
  const seenIds = new Map<string, number>();

  sources.forEach((source, index) => {
    const location = `${registryPath}: sources[${index}] (${source.id})`;
    const previousIndex = seenIds.get(source.id);
    if (previousIndex !== undefined) {
      errors.push(`${location}: duplicate id also used by sources[${previousIndex}].`);
    } else {
      seenIds.set(source.id, index);
    }

    validateOfficialUrl(source.official_url, location, errors);

    const lastReviewed = normalizeDate(source.last_reviewed);
    const nextReviewDue = normalizeDate(source.next_review_due);
    if (nextReviewDue <= lastReviewed) {
      errors.push(
        `${location}: next_review_due (${nextReviewDue}) must be after last_reviewed (${lastReviewed}).`
      );
    }

    const seenAnchorIds = new Set<string>();
    source.anchors.forEach((anchor) => {
      if (seenAnchorIds.has(anchor.id)) {
        errors.push(`${location}: duplicate anchor id '${anchor.id}'.`);
      }
      seenAnchorIds.add(anchor.id);
    });
  });

  if (errors.length > 0) {
    throw new Error(`Invalid registry metadata:\n- ${errors.join("\n- ")}`);
  }
}

function validateOfficialUrl(value: string, location: string, errors: string[]): void {
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    errors.push(`${location}: official_url must be a complete HTTPS URL.`);
    return;
  }

  if (parsed.protocol !== "https:" || !parsed.hostname || !parsed.pathname || parsed.pathname === "/") {
    errors.push(`${location}: official_url must be a complete HTTPS URL.`);
    return;
  }

  if (!officialSourceHosts.has(parsed.hostname.toLowerCase())) {
    errors.push(`${location}: official_url host '${parsed.hostname}' is not an official host.`);
  }
}

function normalizeDate(value: string): string {
  const match = value.match(/^\d{4}-\d{2}-\d{2}/);
  if (!match) {
    throw new Error(`Expected YYYY-MM-DD date, received: ${value}`);
  }
  return match[0];
}

function toDateOnly(value: Date): string {
  return value.toISOString().slice(0, 10);
}
