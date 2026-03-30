
'use client'

import { useRef, useEffect, useState } from 'react'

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
}

interface CanvasProps {
  demo: Demo
  selectedStep: Step | null
  onStepUpdate: (step: Step) => void
}

export default function Canvas({ demo, selectedStep, onStepUpdate }: CanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })

  // Mock sample SaaS interface for demo purposes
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

  const handleElementClick = (event: React.MouseEvent) => {
    const target = event.target as HTMLElement
    
    // Find the closest element with an ID
    let clickedElement = target
    while (clickedElement && !clickedElement.id && clickedElement !== canvasRef.current) {
      clickedElement = clickedElement.parentElement as HTMLElement
    }

    if (clickedElement?.id && selectedStep) {
      const updatedStep = {
        ...selectedStep,
        selector: `#${clickedElement.id}`
      }
      onStepUpdate(updatedStep)
    }
  }

  const renderTooltip = (step: Step) => {
    if (!step.selector) return null

    const element = document.querySelector(step.selector) as HTMLElement
    if (!element) return null

    const rect = element.getBoundingClientRect()
    const canvasRect = canvasRef.current?.getBoundingClientRect()
    if (!canvasRect) return null

    const x = rect.left - canvasRect.left + rect.width / 2
    const y = rect.top - canvasRect.top

    let tooltipX = x
    let tooltipY = y

    // Position tooltip based on step position setting
    switch (step.position) {
      case 'TOP':
        tooltipY = y - 10
        break
      case 'BOTTOM':
        tooltipY = y + rect.height + 10
        break
      case 'LEFT':
        tooltipX = x - 200
        tooltipY = y + rect.height / 2
        break
      case 'RIGHT':
        tooltipX = x + 10
        tooltipY = y + rect.height / 2
        break
      case 'CENTER':
        tooltipX = x
        tooltipY = y + rect.height / 2
        break
    }

    return (
      <div
        key={step.id}
        className={`absolute z-50 bg-white rounded-lg shadow-lg border border-gray-200 p-4 max-w-xs ${
          step.id === selectedStep?.id ? 'ring-2 ring-blue-500' : ''
        }`}
        style={{
          left: `${tooltipX}px`,
          top: `${tooltipY}px`,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div className="flex justify-between items-start mb-2">
          <h4 className="font-semibold text-gray-900 text-sm">{step.title}</h4>
          <span className="text-xs text-gray-500">Step {step.order}</span>
        </div>
        <div 
          className="text-sm text-gray-600"
          dangerouslySetInnerHTML={{ __html: step.content }}
        />
        
        {/* Tooltip pointer */}
        <div className="absolute w-2 h-2 bg-white border border-gray-200 rotate-45 -bottom-1 left-1/2 transform -translate-x-1/2"></div>
      </div>
    )
  }

  const highlightElement = (selector: string) => {
    // Remove existing highlights
    document.querySelectorAll('.demo-highlight').forEach(el => {
      el.classList.remove('demo-highlight')
    })

    // Add highlight to selected element
    const element = document.querySelector(selector)
    if (element) {
      element.classList.add('demo-highlight')
    }
  }

  useEffect(() => {
    if (selectedStep?.selector) {
      highlightElement(selectedStep.selector)
    }
  }, [selectedStep])

  return (
    <div className="relative w-full h-full overflow-auto" ref={canvasRef}>
      {/* Canvas Content */}
      <div onClick={handleElementClick} className="cursor-crosshair">
        <SampleInterface />
      </div>

      {/* Render tooltips for all steps */}
      {demo.steps.map(step => renderTooltip(step))}

      {/* Instructions */}
      <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg border border-gray-200 p-4 max-w-sm">
        <h3 className="font-semibold text-gray-900 mb-2">Canvas Instructions</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• Click on elements to target them for steps</li>
          <li>• Selected step: <strong>{selectedStep?.title || 'None'}</strong></li>
          <li>• Current target: <code className="text-xs bg-gray-100 px-1 py-0.5 rounded">{selectedStep?.selector || 'None'}</code></li>
        </ul>
      </div>

      {/* Highlight styles */}
      <style jsx global>{`
        .demo-highlight {
          outline: 2px solid #3B82F6 !important;
          outline-offset: 2px;
          background-color: rgba(59, 130, 246, 0.1) !important;
        }
      `}</style>
    </div>
  )
}
