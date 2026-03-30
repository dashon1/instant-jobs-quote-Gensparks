
'use client'

import { useState, useEffect } from 'react'

interface Demo {
  id: string
  title: string
  steps: Step[]
}

interface Step {
  id: string
  order: number
  title: string
  content: string
  selector: string
  position: 'TOP' | 'BOTTOM' | 'LEFT' | 'RIGHT' | 'CENTER'
  autoAdvance: boolean
  advanceDelay?: number
}

interface PreviewModeProps {
  demo: Demo
}

export default function PreviewMode({ demo }: PreviewModeProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const sortedSteps = demo.steps.sort((a, b) => a.order - b.order)
  const currentStep = sortedSteps[currentStepIndex]

  useEffect(() => {
    if (isPlaying && currentStep?.autoAdvance) {
      const timer = setTimeout(() => {
        handleNext()
      }, currentStep.advanceDelay || 2000)

      return () => clearTimeout(timer)
    }
  }, [currentStepIndex, isPlaying, currentStep])

  const handleStart = () => {
    setCurrentStepIndex(0)
    setIsPlaying(true)
  }

  const handleStop = () => {
    setIsPlaying(false)
    setCurrentStepIndex(0)
  }

  const handleNext = () => {
    if (currentStepIndex < sortedSteps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1)
    } else {
      setIsPlaying(false)
    }
  }

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1)
    }
  }

  const renderTooltip = () => {
    if (!currentStep || !isPlaying) return null

    // For preview mode, we'll show the tooltip in the center since we don't have the actual target elements
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-6 max-w-md mx-4">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{currentStep.title}</h3>
            <span className="text-sm text-gray-500">
              {currentStepIndex + 1} of {sortedSteps.length}
            </span>
          </div>
          
          <div 
            className="text-gray-700 mb-6"
            dangerouslySetInnerHTML={{ __html: currentStep.content }}
          />
          
          <div className="flex justify-between items-center">
            <button
              onClick={handlePrevious}
              disabled={currentStepIndex === 0}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            <div className="flex space-x-2">
              <button
                onClick={handleStop}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Stop
              </button>
              
              {currentStepIndex < sortedSteps.length - 1 ? (
                <button
                  onClick={handleNext}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleStop}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Finish
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Mock sample SaaS interface (same as Canvas)
  const SampleInterface = () => (
    <div className="w-full h-full bg-gray-100 p-6">
      {/* Sample Dashboard Header */}
      <div className="bg-white rounded-lg shadow-sm mb-6 p-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Project Dashboard</h2>
          <button 
            id="create-project-btn"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            + New Project
          </button>
        </div>
      </div>

      {/* Sample Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <div 
          id="project-card-1"
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md cursor-pointer"
        >
          <h3 className="font-semibold text-gray-900 mb-2">Website Redesign</h3>
          <p className="text-gray-600 text-sm mb-4">Updating the company website with modern design</p>
          <div className="flex justify-between items-center">
            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Active</span>
            <span className="text-gray-500 text-sm">5 tasks</span>
          </div>
        </div>

        <div 
          id="project-card-2"
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md cursor-pointer"
        >
          <h3 className="font-semibold text-gray-900 mb-2">Mobile App</h3>
          <p className="text-gray-600 text-sm mb-4">Developing the iOS and Android mobile application</p>
          <div className="flex justify-between items-center">
            <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">In Progress</span>
            <span className="text-gray-500 text-sm">12 tasks</span>
          </div>
        </div>

        <div 
          id="project-card-3"
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md cursor-pointer"
        >
          <h3 className="font-semibold text-gray-900 mb-2">API Integration</h3>
          <p className="text-gray-600 text-sm mb-4">Integrating third-party APIs for enhanced functionality</p>
          <div className="flex justify-between items-center">
            <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Planning</span>
            <span className="text-gray-500 text-sm">8 tasks</span>
          </div>
        </div>
      </div>

      {/* Sample Navigation */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex space-x-6">
          <button 
            id="dashboard-nav"
            className="text-blue-600 font-medium border-b-2 border-blue-600 pb-2"
          >
            Dashboard
          </button>
          <button 
            id="projects-nav"
            className="text-gray-600 hover:text-gray-900 pb-2"
          >
            Projects
          </button>
          <button 
            id="team-nav"
            className="text-gray-600 hover:text-gray-900 pb-2"
          >
            Team
          </button>
          <button 
            id="settings-nav"
            className="text-gray-600 hover:text-gray-900 pb-2"
          >
            Settings
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="relative w-full h-full">
      {/* Sample Interface */}
      <SampleInterface />

      {/* Preview Controls */}
      <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg border border-gray-200 p-4">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">Preview Mode</span>
          {!isPlaying ? (
            <button
              onClick={handleStart}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium"
              disabled={sortedSteps.length === 0}
            >
              Start Demo
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">
                Step {currentStepIndex + 1} of {sortedSteps.length}
              </span>
              <button
                onClick={handleStop}
                className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
              >
                Stop
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Demo Steps Info */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg border border-gray-200 p-4 max-w-sm">
        <h3 className="font-semibold text-gray-900 mb-2">Demo Steps</h3>
        {sortedSteps.length === 0 ? (
          <p className="text-sm text-gray-600">No steps configured</p>
        ) : (
          <div className="space-y-2">
            {sortedSteps.map((step, index) => (
              <div
                key={step.id}
                className={`text-sm p-2 rounded ${
                  index === currentStepIndex && isPlaying
                    ? 'bg-blue-100 text-blue-800'
                    : 'text-gray-600'
                }`}
              >
                <strong>Step {step.order}:</strong> {step.title}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tooltip Overlay */}
      {renderTooltip()}
    </div>
  )
}
