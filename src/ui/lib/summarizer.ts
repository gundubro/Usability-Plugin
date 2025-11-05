// Context summarization for token management
export function summarizeContext(context: any, maxTokens: number = 1500): string {
  const summary = {
    name: context.name,
    domain: context.domain,
    geo: context.geo,
    personas: context.personas.map((p: any) => ({
      name: p.name,
      ageRange: p.ageRange,
      goals: p.goals.slice(0, 3), // Limit to top 3 goals
      pains: p.pains.slice(0, 2)  // Limit to top 2 pains
    })),
    primaryTasks: context.primaryTasks.slice(0, 5), // Limit to top 5 tasks
    successCriteria: context.successCriteria.slice(0, 3) // Limit to top 3 criteria
  }
  
  let summaryText = JSON.stringify(summary, null, 2)
  
  // If still too long, truncate further
  if (summaryText.length > maxTokens) {
    summaryText = summaryText.substring(0, maxTokens) + '...'
  }
  
  return summaryText
}

export function summarizePRD(prdText: string, maxTokens: number = 1000): string {
  if (!prdText || prdText.length <= maxTokens) {
    return prdText
  }
  
  // Simple truncation - in a real implementation, you'd use LLM summarization
  const sentences = prdText.split('. ')
  let summary = ''
  
  for (const sentence of sentences) {
    if ((summary + sentence).length > maxTokens) {
      break
    }
    summary += sentence + '. '
  }
  
  return summary.trim()
}

export function estimateTokens(text: string): number {
  // Rough estimation: 1 token ≈ 4 characters for English text
  return Math.ceil(text.length / 4)
}
