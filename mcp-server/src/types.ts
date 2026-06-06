import { z } from "zod";

export const sourceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  regime: z.string().min(1),
  official_url: z.string().url(),
  status: z.string().min(1),
  last_reviewed: z.string().min(1),
  next_review_due: z.string().min(1),
  owner: z.string().min(1),
  notes: z.string(),
  celex_id: z.string().min(1).optional()
});

export const registryFileSchema = z.object({
  sources: z.array(sourceSchema)
});

export const freshnessStatusSchema = z.enum(["fresh", "stale", "overdue"]);

export const freshnessSummarySchema = z.object({
  asOf: z.string().min(1),
  status: freshnessStatusSchema,
  overdueSourceIds: z.array(z.string()),
  staleSourceIds: z.array(z.string()),
  nextReviewDue: z.string().nullable()
});

export const toolFindingSchema = z.object({
  type: z.string().min(1),
  summary: z.string().min(1),
  regime: z.string().optional(),
  sourceId: z.string().optional(),
  signal: z.string().optional(),
  evidenceTreatment: z.enum(["untrusted_user_supplied_text"]).optional()
}).catchall(z.unknown());

export const toolOutputSchema = z.object({
  boundary: z.string().min(1),
  sourceIds: z.array(z.string()),
  freshness: freshnessSummarySchema,
  findings: z.array(toolFindingSchema),
  missingEvidence: z.array(z.string()),
  escalation: z.array(z.string()),
  dataSovereigntyWarning: z.string().optional()
}).catchall(z.unknown());

export type SourceRecord = z.infer<typeof sourceSchema>;
export type RegistryFile = z.infer<typeof registryFileSchema>;

export type FreshnessStatus = z.infer<typeof freshnessStatusSchema>;
export type FreshnessSummary = z.infer<typeof freshnessSummarySchema>;

export interface Registry {
  repoRoot: string;
  registryPath: string;
  sources: SourceRecord[];
}

export type ToolFinding = z.infer<typeof toolFindingSchema>;
export type ToolOutput = z.infer<typeof toolOutputSchema>;
