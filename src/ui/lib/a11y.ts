// Simple accessibility checks that can be performed locally
export interface AccessibilityCheck {
  id: string
  name: string
  description: string
  severity: 'low' | 'medium' | 'high'
}

export function performLocalA11yChecks(selectionSummary: any[]): AccessibilityCheck[] {
  const checks: AccessibilityCheck[] = []
  
  // Basic checks based on available information
  selectionSummary.forEach(frame => {
    // Check for text elements that might have contrast issues
    if (frame.type === 'TEXT') {
      checks.push({
        id: 'text-contrast',
        name: 'Text Contrast Check',
        description: `Text element "${frame.name}" - verify color contrast meets WCAG standards`,
        severity: 'medium'
      })
    }
    
    // Check for interactive elements
    if (frame.type === 'FRAME' || frame.type === 'COMPONENT') {
      checks.push({
        id: 'interactive-focus',
        name: 'Interactive Element Focus',
        description: `Interactive element "${frame.name}" - ensure keyboard accessibility`,
        severity: 'high'
      })
    }
  })
  
  return checks
}

export function getA11yScore(checks: AccessibilityCheck[]): number {
  if (checks.length === 0) return 1.0
  
  const highIssues = checks.filter(c => c.severity === 'high').length
  const mediumIssues = checks.filter(c => c.severity === 'medium').length
  const lowIssues = checks.filter(c => c.severity === 'low').length
  
  // Calculate score based on issue severity
  const penalty = (highIssues * 0.3) + (mediumIssues * 0.15) + (lowIssues * 0.05)
  return Math.max(0, 1.0 - penalty)
}
