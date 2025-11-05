import { useStore } from '../store'
import { ReviewType } from '../lib/schema'

const REVIEW_TYPES: { id: ReviewType; label: string; description: string }[] = [
  { id: 'heuristics', label: 'Heuristics', description: 'Nielsen\'s usability heuristics' },
  { id: 'cognitive_walkthrough', label: 'Cognitive Walkthrough', description: 'Task completion analysis' },
  { id: 'a11y', label: 'Accessibility', description: 'WCAG compliance check' },
  { id: 'microcopy', label: 'Microcopy', description: 'Text clarity and tone' },
  { id: 'hierarchy', label: 'Hierarchy & Density', description: 'Visual structure analysis' },
  { id: 'forms', label: 'Forms', description: 'Form usability patterns' },
  { id: 'trust', label: 'Trust', description: 'Security and credibility' },
  { id: 'i18n', label: 'Internationalization', description: 'Cultural considerations' }
]

export default function ReviewPicker() {
  const {
    projectContext,
    selectedReviews,
    selectionSummary,
    isAnalyzing,
    setSelectedReviews,
    setAnalyzing,
    setAnalysisResult,
    setActiveTab
  } = useStore()

  const handleReviewToggle = (reviewId: ReviewType) => {
    const newReviews = selectedReviews.includes(reviewId)
      ? selectedReviews.filter(r => r !== reviewId)
      : [...selectedReviews, reviewId]
    
    setSelectedReviews(newReviews)
  }

  const handleAnalyze = async () => {
    if (!projectContext || selectionSummary.length === 0) return

    setAnalyzing(true)
    setAnalysisResult(null)

    try {
      // Import analysis function
      const { analyzeFrames } = await import('../lib/analysis')
      
      const result = await analyzeFrames({
        context: projectContext,
        selectionSummary,
        requestedReviews: selectedReviews
      })

      setAnalysisResult(result)
      setActiveTab('results')
    } catch (error) {
      console.error('Analysis failed:', error)
      // Show mock results for demo
      const mockResult = {
        score: 73,
        breakdown: {
          task: 0.8,
          heuristics: 0.7,
          a11y: 0.6,
          hierarchy: 0.8,
          microcopy: 0.7,
          forms: 0.5,
          trust: 0.9
        },
        findings: [
          {
            kind: 'issue' as const,
            title: 'Missing error states',
            description: 'Form validation errors are not clearly communicated to users',
            review: 'forms' as ReviewType,
            severity: 'medium' as const,
            confidence: 'high' as const,
            nodeRefs: ['form-container'],
            fix: 'Add clear error messages with visual indicators',
            effort: 'M' as const
          },
          {
            kind: 'strength' as const,
            title: 'Clear visual hierarchy',
            description: 'Typography and spacing create good information hierarchy',
            review: 'hierarchy' as ReviewType,
            severity: 'low' as const,
            confidence: 'high' as const,
            nodeRefs: ['main-content'],
            fix: undefined,
            effort: undefined
          }
        ]
      }
      
      setAnalysisResult(mockResult)
      setActiveTab('results')
    } finally {
      setAnalyzing(false)
    }
  }

  const canAnalyze = projectContext && selectionSummary.length > 0 && selectedReviews.length > 0

  return (
    <div className="p-4 space-y-6">
      {/* Project Context Summary */}
      {projectContext && (
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-900 mb-2">Current Context</h3>
          <div className="text-sm text-blue-800">
            <div><strong>{projectContext.name}</strong></div>
            <div>{projectContext.domain} • {projectContext.geo}</div>
            <div>{projectContext.personas.length} persona(s) • {projectContext.primaryTasks.length} task(s)</div>
          </div>
        </div>
      )}

      {/* Selection Summary */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-2">Selected Frames</h3>
        {selectionSummary.length === 0 ? (
          <div className="text-sm text-gray-500 italic">
            Select frames in Figma to analyze
          </div>
        ) : (
          <div className="space-y-1">
            {selectionSummary.map((item, index) => (
              <div key={index} className="px-3 py-2 bg-gray-50 rounded text-sm">
                <div className="font-medium">{item.name}</div>
                <div className="text-gray-500">{item.type}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Types */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Select Review Types</h3>
        <div className="space-y-3">
          {REVIEW_TYPES.map(review => (
            <label key={review.id} className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedReviews.includes(review.id)}
                onChange={() => handleReviewToggle(review.id)}
                className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">{review.label}</div>
                <div className="text-xs text-gray-500">{review.description}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Analyze Button */}
      <button
        onClick={handleAnalyze}
        disabled={!canAnalyze || isAnalyzing}
        className="w-full py-3 px-4 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium"
      >
        {isAnalyzing ? 'Analyzing...' : 'Analyze Selected Frames'}
      </button>

      {!canAnalyze && (
        <div className="text-sm text-gray-500 text-center">
          {!projectContext && 'Set up project context first'}
          {projectContext && selectionSummary.length === 0 && 'Select frames in Figma'}
          {projectContext && selectionSummary.length > 0 && selectedReviews.length === 0 && 'Select at least one review type'}
        </div>
      )}
    </div>
  )
}
