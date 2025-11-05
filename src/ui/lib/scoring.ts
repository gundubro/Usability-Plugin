export const DEFAULT_WEIGHTS = {
  task: 0.25,
  heuristics: 0.20,
  a11y: 0.15,
  hierarchy: 0.15,
  microcopy: 0.10,
  forms: 0.10,
  trust: 0.05
};

export function weightedScore(breakdown: Record<string, number>): number {
  const w = DEFAULT_WEIGHTS;
  return Math.round(
    100 * (
      (breakdown.task ?? 0) * w.task +
      (breakdown.heuristics ?? 0) * w.heuristics +
      (breakdown.a11y ?? 0) * w.a11y +
      (breakdown.hierarchy ?? 0) * w.hierarchy +
      (breakdown.microcopy ?? 0) * w.microcopy +
      (breakdown.forms ?? 0) * w.forms +
      (breakdown.trust ?? 0) * w.trust
    )
  );
}

export function getScoreColor(score: number): string {
  if (score >= 80) return "text-green-600";
  if (score >= 60) return "text-yellow-600";
  return "text-red-600";
}

export function getSeverityColor(severity: string): string {
  switch (severity) {
    case "high": return "bg-red-100 text-red-800";
    case "medium": return "bg-yellow-100 text-yellow-800";
    case "low": return "bg-green-100 text-green-800";
    default: return "bg-gray-100 text-gray-800";
  }
}

export function getConfidenceColor(confidence: string): string {
  switch (confidence) {
    case "high": return "bg-blue-100 text-blue-800";
    case "medium": return "bg-purple-100 text-purple-800";
    case "low": return "bg-gray-100 text-gray-800";
    default: return "bg-gray-100 text-gray-800";
  }
}
