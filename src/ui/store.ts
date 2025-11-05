import { create } from 'zustand'
import { ProjectContext, ReviewType, ReviewResult, SelectionSummary } from './lib/schema'

interface AppState {
  // UI State
  activeTab: 'context' | 'analysis' | 'results'
  
  // Project Context
  projectContext: ProjectContext | null
  contexts: ProjectContext[]
  
  // Analysis State
  selectedReviews: ReviewType[]
  selectionSummary: SelectionSummary[]
  isAnalyzing: boolean
  
  // Results
  analysisResult: ReviewResult | null
  
  // Actions
  setActiveTab: (tab: 'context' | 'analysis' | 'results') => void
  setProjectContext: (context: ProjectContext) => void
  saveContext: (context: ProjectContext) => void
  loadContext: (id: string) => void
  setSelectedReviews: (reviews: ReviewType[]) => void
  setSelectionSummary: (summary: SelectionSummary[]) => void
  setAnalyzing: (analyzing: boolean) => void
  setAnalysisResult: (result: ReviewResult | null) => void
  clearResults: () => void
}

export const useStore = create<AppState>((set, get) => ({
  // Initial state
  activeTab: 'context',
  projectContext: null,
  contexts: [],
  selectedReviews: ['heuristics', 'microcopy'],
  selectionSummary: [],
  isAnalyzing: false,
  analysisResult: null,
  
  // Actions
  setActiveTab: (tab) => set({ activeTab: tab }),
  
  setProjectContext: (context) => set({ projectContext: context }),
  
  saveContext: (context) => {
    const contexts = get().contexts
    const existingIndex = contexts.findIndex(c => c.id === context.id)
    
    if (existingIndex >= 0) {
      contexts[existingIndex] = { ...context, updatedAt: Date.now() }
    } else {
      contexts.push({ ...context, createdAt: Date.now(), updatedAt: Date.now() })
    }
    
    set({ contexts, projectContext: context })
    
    // Save to Figma clientStorage
    parent.postMessage({
      pluginMessage: {
        type: 'SAVE_CONTEXT',
        context: { ...context, updatedAt: Date.now() }
      }
    }, '*')
  },
  
  loadContext: (id) => {
    const context = get().contexts.find(c => c.id === id)
    if (context) {
      set({ projectContext: context })
    }
  },
  
  setSelectedReviews: (reviews) => set({ selectedReviews: reviews }),
  
  setSelectionSummary: (summary) => set({ selectionSummary: summary }),
  
  setAnalyzing: (analyzing) => set({ isAnalyzing: analyzing }),
  
  setAnalysisResult: (result) => set({ analysisResult: result }),
  
  clearResults: () => set({ analysisResult: null })
}))
