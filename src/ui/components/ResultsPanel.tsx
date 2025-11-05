import { useStore } from '../store'
import { weightedScore, getScoreColor, getSeverityColor, getConfidenceColor } from '../lib/scoring'

export default function ResultsPanel() {
  const { analysisResult, setActiveTab } = useStore()

  if (!analysisResult) {
    return (
      <div className="p-4 text-center text-gray-500">
        <div className="text-lg mb-2">No analysis results yet</div>
        <div className="text-sm">Run an analysis to see results here</div>
        <button
          onClick={() => setActiveTab('analysis')}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Go to Analysis
        </button>
      </div>
    )
  }

  const score = weightedScore(analysisResult.breakdown)
  const issues = analysisResult.findings.filter(f => f.kind === 'issue')
  const strengths = analysisResult.findings.filter(f => f.kind === 'strength')

  const handleCreateAnnotations = () => {
    parent.postMessage({
      pluginMessage: {
        type: 'DUPLICATE_AND_ANNOTATE',
        findings: analysisResult.findings
      }
    }, '*')
  }

  const handleExportReport = () => {
    // Import and generate report
    import('../lib/markdown').then(({ generateReport }) => {
      const report = generateReport(analysisResult)
      
      // Create and download file
      const blob = new Blob([report], { type: 'text/markdown' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `ux-review-report-${Date.now()}.md`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    })
  }

  return (
    <div className="p-4 space-y-6">
      {/* Overall Score */}
      <div className="text-center">
        <div className={`text-4xl font-bold ${getScoreColor(score)}`}>
          {score}/100
        </div>
        <div className="text-sm text-gray-600 mt-1">Overall UX Score</div>
      </div>

      {/* Score Breakdown */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-3">Score Breakdown</h3>
        <div className="space-y-2">
          {Object.entries(analysisResult.breakdown).map(([dimension, value]) => (
            <div key={dimension} className="flex items-center justify-between">
              <div className="text-sm capitalize">{dimension}</div>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${value * 100}%` }}
                  />
                </div>
                <div className="text-sm font-medium w-8 text-right">
                  {Math.round(value * 100)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Issues */}
      {issues.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">
            Issues ({issues.length})
          </h3>
          <div className="space-y-3">
            {issues.map((finding, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-start justify-between mb-2">
                  <div className="font-medium text-sm">{finding.title}</div>
                  <div className="flex space-x-1">
                    {finding.severity && (
                      <span className={`px-2 py-1 rounded text-xs ${getSeverityColor(finding.severity)}`}>
                        {finding.severity}
                      </span>
                    )}
                    <span className={`px-2 py-1 rounded text-xs ${getConfidenceColor(finding.confidence)}`}>
                      {finding.confidence}
                    </span>
                  </div>
                </div>
                <div className="text-sm text-gray-600 mb-2">{finding.description}</div>
                {finding.fix && (
                  <div className="text-sm">
                    <span className="font-medium">Fix:</span> {finding.fix}
                  </div>
                )}
                {finding.nodeRefs && finding.nodeRefs.length > 0 && (
                  <div className="text-xs text-gray-500 mt-1">
                    Affects: {finding.nodeRefs.join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Strengths */}
      {strengths.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-3">
            Strengths ({strengths.length})
          </h3>
          <div className="space-y-3">
            {strengths.map((finding, index) => (
              <div key={index} className="border border-green-200 bg-green-50 rounded-lg p-3">
                <div className="flex items-start justify-between mb-2">
                  <div className="font-medium text-sm text-green-900">{finding.title}</div>
                  <span className={`px-2 py-1 rounded text-xs ${getConfidenceColor(finding.confidence)}`}>
                    {finding.confidence}
                  </span>
                </div>
                <div className="text-sm text-green-800">{finding.description}</div>
                {finding.nodeRefs && finding.nodeRefs.length > 0 && (
                  <div className="text-xs text-green-600 mt-1">
                    In: {finding.nodeRefs.join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="space-y-3">
        <button
          onClick={handleCreateAnnotations}
          className="w-full py-2 px-4 bg-green-500 text-white rounded-md hover:bg-green-600 font-medium"
        >
          Create Annotated Frame
        </button>
        
        <button
          onClick={handleExportReport}
          className="w-full py-2 px-4 bg-gray-500 text-white rounded-md hover:bg-gray-600 font-medium"
        >
          Export Report
        </button>
      </div>
    </div>
  )
}
