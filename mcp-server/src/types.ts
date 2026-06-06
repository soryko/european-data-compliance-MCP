import { z } from "zod";

export const sourceAnchorSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  locator: z.string().min(1)
}).strict();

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
  celex_id: z.string().min(1).optional(),
  anchors: z.array(sourceAnchorSchema).min(1)
}).strict();

export const registryFileSchema = z.object({
  sources: z.array(sourceSchema)
});

export const freshnessStatusSchema = z.enum(["fresh", "stale", "overdue", "unknown"]);

export const analysisStatusSchema = z.enum([
  "informational",
  "needs_more_evidence",
  "requires_human_review",
  "out_of_scope",
  "source_not_found"
]);

export const freshnessSummarySchema = z.object({
  asOf: z.string().min(1),
  status: freshnessStatusSchema,
  overdueSourceIds: z.array(z.string()),
  staleSourceIds: z.array(z.string()),
  nextReviewDue: z.string().nullable()
});

export const citedSourceAnchorSchema = sourceAnchorSchema.extend({
  sourceId: z.string().min(1)
}).strict();

export const toolFindingSchema = z.object({
  type: z.string().min(1),
  summary: z.string().min(1),
  regime: z.string().optional(),
  sourceId: z.string().optional(),
  sourceIds: z.array(z.string()).optional(),
  signal: z.string().optional(),
  title: z.string().optional(),
  officialUrl: z.string().url().optional(),
  owner: z.string().optional(),
  notes: z.string().optional(),
  celexId: z.string().nullable().optional(),
  evidenceTreatment: z.enum(["untrusted_user_supplied_text"]).optional()
}).strict();

export const toolOutputSchema = z.object({
  boundary: z.string().min(1),
  supportedLanguage: z.literal("en"),
  jurisdictionScope: z.literal("EU/EEA"),
  analysisStatus: analysisStatusSchema,
  sourceIds: z.array(z.string()),
  sourceAnchors: z.array(citedSourceAnchorSchema),
  freshness: freshnessSummarySchema,
  findings: z.array(toolFindingSchema),
  missingEvidence: z.array(z.string()),
  escalation: z.array(z.string()),
  dataSovereigntyWarning: z.string().optional()
}).strict();

export type SourceRecord = z.infer<typeof sourceSchema>;
export type SourceAnchor = z.infer<typeof sourceAnchorSchema>;
export type CitedSourceAnchor = z.infer<typeof citedSourceAnchorSchema>;
export type RegistryFile = z.infer<typeof registryFileSchema>;

export type FreshnessStatus = z.infer<typeof freshnessStatusSchema>;
export type FreshnessSummary = z.infer<typeof freshnessSummarySchema>;
export type AnalysisStatus = z.infer<typeof analysisStatusSchema>;

export interface Registry {
  repoRoot: string;
  registryPath: string;
  sources: SourceRecord[];
}

export type ToolFinding = z.infer<typeof toolFindingSchema>;
export type ToolOutput = z.infer<typeof toolOutputSchema>;
