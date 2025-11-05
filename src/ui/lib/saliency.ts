// Simple saliency and visual hierarchy analysis
export interface HierarchyCheck {
  id: string
  name: string
  description: string
  severity: 'low' | 'medium' | 'high'
}

export function analyzeVisualHierarchy(selectionSummary: any[]): HierarchyCheck[] {
  const checks: HierarchyCheck[] = []
  
  // Basic hierarchy checks
  const frames = selectionSummary.filter(item => item.type === 'FRAME')
  const textElements = selectionSummary.filter(item => item.type === 'TEXT')
  
  if (textElements.length > 0) {
    checks.push({
      id: 'heading-hierarchy',
      name: 'Heading Hierarchy',
      description: 'Verify proper heading structure (H1 > H2 > H3)',
      severity: 'medium'
    })
  }
  
  if (frames.length > 0) {
    checks.push({
      id: 'visual-grouping',
      name: 'Visual Grouping',
      description: 'Check for logical grouping of related elements',
      severity: 'low'
    })
  }
  
  return checks
}

export function getHierarchyScore(checks: HierarchyCheck[]): number {
  if (checks.length === 0) return 1.0
  
  const highIssues = checks.filter(c => c.severity === 'high').length
  const mediumIssues = checks.filter(c => c.severity === 'medium').length
  const lowIssues = checks.filter(c => c.severity === 'low').length
  
  const penalty = (highIssues * 0.25) + (mediumIssues * 0.1) + (lowIssues * 0.05)
  return Math.max(0, 1.0 - penalty)
}
