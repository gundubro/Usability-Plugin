import { getLLM, safeJsonParse } from './adapters/llm'
import { weightedScore } from './scoring'
import { AnalysisRequest, ReviewResult } from './schema'

const SYSTEM_PROMPT = `You are a senior UX reviewer with expertise in usability, accessibility, and user experience design. 

Use the provided project context (domain, geography, personas, tasks, success criteria) to perform contextually relevant reviews. Focus ONLY on the requested review types and be specific in your analysis.

Guidelines:
- Cite specific heuristics or principles when applicable
- Estimate confidence based on available evidence
- Avoid generic advice - be specific to the context
- Consider the target personas and their goals
- Account for cultural/geographic factors when relevant
- Focus on actionable findings with clear fixes

Return your analysis as valid JSON in this exact format:
{
  "breakdown": {
    "task": 0.0-1.0,
    "heuristics": 0.0-1.0,
    "a11y": 0.0-1.0,
    "hierarchy": 0.0-1.0,
    "microcopy": 0.0-1.0,
    "forms": 0.0-1.0,
    "trust": 0.0-1.0
  },
  "findings": [
    {
      "kind": "issue|strength",
      "title": "Brief descriptive title",
      "description": "Detailed explanation",
      "review": "heuristics|cognitive_walkthrough|a11y|microcopy|hierarchy|forms|trust|i18n",
      "heuristicRef": "optional reference",
      "affectedPersona": "optional persona name",
      "severity": "low|medium|high",
      "confidence": "low|medium|high",
      "nodeRefs": ["nodeName or id"],
      "fix": "specific suggested fix",
      "effort": "S|M|L"
    }
  ]
}`

export async function analyzeFrames(request: AnalysisRequest): Promise<ReviewResult> {
  const llm = await getLLM()
  
  const userPrompt = buildUserPrompt(request)
  
  try {
    const response = await llm.complete({
      system: SYSTEM_PROMPT,
      user: userPrompt,
      maxTokens: 1500
    })
    
    const parsed = safeJsonParse(response, {
      breakdown: {
        task: 0.5,
        heuristics: 0.5,
        a11y: 0.5,
        hierarchy: 0.5,
        microcopy: 0.5,
        forms: 0.5,
        trust: 0.5
      },
      findings: []
    })
    
    const score = weightedScore(parsed.breakdown)
    
    return {
      score,
      breakdown: parsed.breakdown,
      findings: parsed.findings
    }
  } catch (error) {
    console.error('Analysis failed:', error)
    throw new Error('Failed to analyze frames')
  }
}

function buildUserPrompt(request: AnalysisRequest): string {
  const { context, selectionSummary, requestedReviews, prdSummary } = request
  
  let prompt = `Project Context:
- Name: ${context.name}
- Domain: ${context.domain}
- Geography: ${context.geo}
- Personas: ${context.personas.map(p => `${p.name} (${p.ageRange || 'unknown age'})`).join(', ')}
- Primary Tasks: ${context.primaryTasks.join(', ')}
- Success Criteria: ${context.successCriteria.join(', ')}

Selected Frames to Review:
${selectionSummary.map(frame => `- ${frame.name} (${frame.type})`).join('\n')}

Requested Review Types: ${requestedReviews.join(', ')}

`

  if (prdSummary) {
    prompt += `PRD Summary:\n${prdSummary}\n\n`
  }

  prompt += `Please analyze the selected frames for the requested review types, considering the project context and personas. Focus on actionable findings that will improve the user experience for the target audience.`

  return prompt
}
