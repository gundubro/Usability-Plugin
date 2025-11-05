export type Domain = "saas" | "fintech" | "health" | "commerce" | "education" | "other";
export type Geo = "global" | "IN" | "US" | "EU" | "GCC" | "SEA" | "LATAM" | "OTHER";

export interface Persona {
  name: string;
  ageRange?: string;
  goals: string[];
  pains: string[];
  accessibilityNeeds?: string[];
}

export interface ProjectContext {
  id: string;
  name: string;
  domain: Domain;
  geo: Geo;
  personas: Persona[];
  primaryTasks: string[];
  successCriteria: string[];
  prdSummary?: string;
  createdAt: number;
  updatedAt: number;
}

export type ReviewType =
  | "heuristics"
  | "cognitive_walkthrough"
  | "a11y"
  | "microcopy"
  | "hierarchy"
  | "forms"
  | "trust"
  | "i18n";

export type Severity = "low" | "medium" | "high";
export type Confidence = "low" | "medium" | "high";

export interface Finding {
  kind: "issue" | "strength";
  title: string;
  description: string;
  review: ReviewType;
  heuristicRef?: string;
  affectedPersona?: string;
  severity?: Severity;
  confidence: Confidence;
  nodeRefs?: string[];
  fix?: string;
  effort?: "S" | "M" | "L";
}

export interface ReviewResult {
  score: number;
  breakdown: Record<string, number>;
  findings: Finding[];
}

export interface SelectionSummary {
  id: string;
  name: string;
  type: string;
}

export interface AnalysisRequest {
  context: ProjectContext;
  selectionSummary: SelectionSummary[];
  requestedReviews: ReviewType[];
  prdSummary?: string;
}
