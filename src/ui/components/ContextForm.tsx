import { useState } from 'react'
import { useStore } from '../store'
import { ProjectContext, Domain, Geo, Persona } from '../lib/schema'

const DOMAINS: Domain[] = ['saas', 'fintech', 'health', 'commerce', 'education', 'other']
const GEO_OPTIONS: Geo[] = ['global', 'IN', 'US', 'EU', 'GCC', 'SEA', 'LATAM', 'OTHER']

export default function ContextForm() {
  const { projectContext, contexts, saveContext, loadContext } = useStore()
  
  const [formData, setFormData] = useState<Partial<ProjectContext>>({
    name: '',
    domain: 'saas',
    geo: 'global',
    personas: [],
    primaryTasks: [],
    successCriteria: [],
    prdSummary: ''
  })

  const [newPersona, setNewPersona] = useState<Partial<Persona>>({
    name: '',
    ageRange: '',
    goals: [],
    pains: [],
    accessibilityNeeds: []
  })

  const [newTask, setNewTask] = useState('')
  const [newCriteria, setNewCriteria] = useState('')
  const [prdText, setPrdText] = useState('')

  const handleSave = () => {
    if (!formData.name) return
    
    const context: ProjectContext = {
      id: projectContext?.id || `context-${Date.now()}`,
      name: formData.name,
      domain: formData.domain || 'saas',
      geo: formData.geo || 'global',
      personas: formData.personas || [],
      primaryTasks: formData.primaryTasks || [],
      successCriteria: formData.successCriteria || [],
      prdSummary: prdText,
      createdAt: projectContext?.createdAt || Date.now(),
      updatedAt: Date.now()
    }
    
    saveContext(context)
  }

  const handleLoad = (contextId: string) => {
    loadContext(contextId)
    const context = contexts.find(c => c.id === contextId)
    if (context) {
      setFormData(context)
      setPrdText(context.prdSummary || '')
    }
  }

  const addPersona = () => {
    if (!newPersona.name) return
    
    const persona: Persona = {
      name: newPersona.name,
      ageRange: newPersona.ageRange,
      goals: newPersona.goals || [],
      pains: newPersona.pains || [],
      accessibilityNeeds: newPersona.accessibilityNeeds || []
    }
    
    setFormData(prev => ({
      ...prev,
      personas: [...(prev.personas || []), persona]
    }))
    
    setNewPersona({ name: '', ageRange: '', goals: [], pains: [], accessibilityNeeds: [] })
  }

  const addTask = () => {
    if (!newTask.trim()) return
    
    setFormData(prev => ({
      ...prev,
      primaryTasks: [...(prev.primaryTasks || []), newTask.trim()]
    }))
    
    setNewTask('')
  }

  const addCriteria = () => {
    if (!newCriteria.trim()) return
    
    setFormData(prev => ({
      ...prev,
      successCriteria: [...(prev.successCriteria || []), newCriteria.trim()]
    }))
    
    setNewCriteria('')
  }

  return (
    <div className="p-4 space-y-6">
      {/* Saved Contexts */}
      {contexts.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-900 mb-2">Saved Contexts</h3>
          <div className="space-y-2">
            {contexts.map(context => (
              <button
                key={context.id}
                onClick={() => handleLoad(context.id)}
                className="w-full text-left p-2 bg-gray-50 rounded border hover:bg-gray-100"
              >
                <div className="font-medium">{context.name}</div>
                <div className="text-xs text-gray-500">{context.domain} • {context.geo}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Project Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Project Name
        </label>
        <input
          type="text"
          value={formData.name || ''}
          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter project name"
        />
      </div>

      {/* Domain & Geo */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Domain
          </label>
          <select
            value={formData.domain || 'saas'}
            onChange={(e) => setFormData(prev => ({ ...prev, domain: e.target.value as Domain }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {DOMAINS.map(domain => (
              <option key={domain} value={domain}>
                {domain.charAt(0).toUpperCase() + domain.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Geography
          </label>
          <select
            value={formData.geo || 'global'}
            onChange={(e) => setFormData(prev => ({ ...prev, geo: e.target.value as Geo }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {GEO_OPTIONS.map(geo => (
              <option key={geo} value={geo}>
                {geo === 'IN' ? 'India' : geo === 'US' ? 'United States' : geo === 'EU' ? 'Europe' : geo}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Personas */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-2">Personas</h3>
        <div className="space-y-2">
          {formData.personas?.map((persona, index) => (
            <div key={index} className="p-3 bg-gray-50 rounded border">
              <div className="font-medium">{persona.name}</div>
              {persona.ageRange && <div className="text-sm text-gray-600">Age: {persona.ageRange}</div>}
              {persona.goals.length > 0 && (
                <div className="text-sm text-gray-600">Goals: {persona.goals.join(', ')}</div>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-3 space-y-2">
          <input
            type="text"
            value={newPersona.name || ''}
            onChange={(e) => setNewPersona(prev => ({ ...prev, name: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Persona name"
          />
          <button
            onClick={addPersona}
            className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
          >
            Add Persona
          </button>
        </div>
      </div>

      {/* Primary Tasks */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-2">Primary Tasks</h3>
        <div className="space-y-1">
          {formData.primaryTasks?.map((task, index) => (
            <div key={index} className="px-3 py-1 bg-gray-50 rounded text-sm">
              {task}
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., Create post, Checkout"
          />
          <button
            onClick={addTask}
            className="px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Add
          </button>
        </div>
      </div>

      {/* Success Criteria */}
      <div>
        <h3 className="text-sm font-medium text-gray-900 mb-2">Success Criteria</h3>
        <div className="space-y-1">
          {formData.successCriteria?.map((criteria, index) => (
            <div key={index} className="px-3 py-1 bg-gray-50 rounded text-sm">
              {criteria}
            </div>
          ))}
        </div>
        <div className="mt-2 flex gap-2">
          <input
            type="text"
            value={newCriteria}
            onChange={(e) => setNewCriteria(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="e.g., User completes checkout in <2 min"
          />
          <button
            onClick={addCriteria}
            className="px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Add
          </button>
        </div>
      </div>

      {/* PRD Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          PRD/Requirements (Optional)
        </label>
        <textarea
          value={prdText}
          onChange={(e) => setPrdText(e.target.value)}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Paste your product requirements document or brief description..."
        />
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        disabled={!formData.name}
        className="w-full py-2 px-4 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        Save Context
      </button>
    </div>
  )
}
