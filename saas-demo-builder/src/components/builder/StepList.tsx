
'use client'

import { useState } from 'react'

interface Step {
  id: string
  order: number
  title: string
  content: string
  selector: string
  position: 'TOP' | 'BOTTOM' | 'LEFT' | 'RIGHT' | 'CENTER'
}

interface StepListProps {
  steps: Step[]
  selectedStep: Step | null
  onStepSelect: (step: Step) => void
  onStepCreate: (stepData: Partial<Step>) => void
  onStepDelete: (stepId: string) => void
}

export default function StepList({
  steps,
  selectedStep,
  onStepSelect,
  onStepCreate,
  onStepDelete
}: StepListProps) {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newStepTitle, setNewStepTitle] = useState('')

  const handleCreateStep = () => {
    if (!newStepTitle.trim()) return

    onStepCreate({
      title: newStepTitle,
      content: 'Click to edit this step content...',
      selector: '',
      position: 'BOTTOM'
    })

    setNewStepTitle('')
    setShowCreateForm(false)
  }

  const handleDeleteStep = (stepId: string, event: React.MouseEvent) => {
    event.stopPropagation()
    if (confirm('Are you sure you want to delete this step?')) {
      onStepDelete(stepId)
    }
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Demo Steps</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700"
          title="Add Step"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Create Step Form */}
      {showCreateForm && (
        <div className="mb-4 p-4 bg-gray-50 rounded-lg border">
          <input
            type="text"
            placeholder="Step title..."
            value={newStepTitle}
            onChange={(e) => setNewStepTitle(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded mb-3"
            autoFocus
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCreateStep()
              if (e.key === 'Escape') {
                setShowCreateForm(false)
                setNewStepTitle('')
              }
            }}
          />
          <div className="flex space-x-2">
            <button
              onClick={handleCreateStep}
              className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
            >
              Create
            </button>
            <button
              onClick={() => {
                setShowCreateForm(false)
                setNewStepTitle('')
              }}
              className="bg-gray-300 text-gray-700 px-3 py-1 rounded text-sm hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Steps List */}
      <div className="space-y-2">
        {steps.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="mb-2">No steps yet</p>
            <button
              onClick={() => setShowCreateForm(true)}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Create your first step
            </button>
          </div>
        ) : (
          steps
            .sort((a, b) => a.order - b.order)
            .map((step) => (
              <div
                key={step.id}
                onClick={() => onStepSelect(step)}
                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                  selectedStep?.id === step.id
                    ? 'bg-blue-50 border-blue-300'
                    : 'bg-white border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        Step {step.order}
                      </span>
                      {!step.selector && (
                        <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                          No Target
                        </span>
                      )}
                    </div>
                    
                    <h3 className="font-medium text-gray-900 mb-1">{step.title}</h3>
                    
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {step.content.replace(/<[^>]*>/g, '').substring(0, 60)}...
                    </p>
                    
                    {step.selector && (
                      <p className="text-xs text-gray-500 mt-2 font-mono bg-gray-100 px-2 py-1 rounded">
                        {step.selector}
                      </p>
                    )}
                  </div>
                  
                  <button
                    onClick={(e) => handleDeleteStep(step.id, e)}
                    className="ml-2 text-gray-400 hover:text-red-500 p-1"
                    title="Delete Step"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
        )}
      </div>

      {/* Help Text */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">Tips</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Drag steps to reorder them</li>
          <li>• Click elements on the canvas to target them</li>
          <li>• Use the preview mode to test your demo</li>
        </ul>
      </div>
    </div>
  )
}
