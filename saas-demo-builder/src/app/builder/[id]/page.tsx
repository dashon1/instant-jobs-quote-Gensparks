
'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Header from '../../../components/common/Header'
import Canvas from '../../../components/builder/Canvas'
import StepList from '../../../components/builder/StepList'
import StepForm from '../../../components/builder/StepForm'
import PreviewMode from '../../../components/builder/PreviewMode'
import { useDemoContext } from '../../../context/DemoContext'

interface Demo {
  id: string
  title: string
  description?: string
  isPublished: boolean
  startUrl?: string
  targetSelector?: string
  steps: Step[]
  brand?: Brand
  user: { id: string; name?: string; email: string }
}

interface Step {
  id: string
  demoId: string
  order: number
  title: string
  content: string
  selector: string
  position: 'TOP' | 'BOTTOM' | 'LEFT' | 'RIGHT' | 'CENTER'
  isInteractive: boolean
  actionType?: 'CLICK' | 'HOVER' | 'FORM_FILL' | 'NAVIGATE' | 'WAIT'
  actionValue?: string
  autoAdvance: boolean
  advanceDelay?: number
}

interface Brand {
  id: string
  demoId: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  textColor: string
  backgroundColor: string
  fontFamily: string
  fontSize: string
  logoUrl?: string
}

export default function DemoBuilder() {
  const params = useParams()
  const { setCurrentDemo } = useDemoContext()
  
  const [demo, setDemo] = useState<Demo | null>(null)
  const [selectedStep, setSelectedStep] = useState<Step | null>(null)
  const [isPreviewMode, setIsPreviewMode] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (params.id) {
      fetchDemo(params.id as string)
    }
  }, [params.id])

  const fetchDemo = async (id: string) => {
    try {
      const response = await fetch(`/api/demos/${id}`)
      if (response.ok) {
        const data = await response.json()
        setDemo(data)
        setCurrentDemo(data)
        if (data.steps.length > 0) {
          setSelectedStep(data.steps[0])
        }
      }
    } catch (error) {
      console.error('Error fetching demo:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveDemo = async (updates: Partial<Demo>) => {
    if (!demo) return

    setSaving(true)
    try {
      const response = await fetch(`/api/demos/${demo.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      })

      if (response.ok) {
        const updatedDemo = await response.json()
        setDemo(updatedDemo)
      }
    } catch (error) {
      console.error('Error saving demo:', error)
    } finally {
      setSaving(false)
    }
  }

  const handleStepUpdate = async (step: Step) => {
    try {
      const response = await fetch(`/api/demos/${demo?.id}/steps/${step.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(step)
      })

      if (response.ok) {
        const updatedStep = await response.json()
        setDemo(prev => prev ? {
          ...prev,
          steps: prev.steps.map(s => s.id === updatedStep.id ? updatedStep : s)
        } : null)
        setSelectedStep(updatedStep)
      }
    } catch (error) {
      console.error('Error updating step:', error)
    }
  }

  const handleStepCreate = async (stepData: Partial<Step>) => {
    if (!demo) return

    try {
      const response = await fetch(`/api/demos/${demo.id}/steps`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(stepData)
      })

      if (response.ok) {
        const newStep = await response.json()
        setDemo(prev => prev ? {
          ...prev,
          steps: [...prev.steps, newStep].sort((a, b) => a.order - b.order)
        } : null)
        setSelectedStep(newStep)
      }
    } catch (error) {
      console.error('Error creating step:', error)
    }
  }

  const handleStepDelete = async (stepId: string) => {
    if (!demo) return

    try {
      const response = await fetch(`/api/demos/${demo.id}/steps/${stepId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setDemo(prev => prev ? {
          ...prev,
          steps: prev.steps.filter(s => s.id !== stepId)
        } : null)
        
        if (selectedStep?.id === stepId) {
          const remainingSteps = demo.steps.filter(s => s.id !== stepId)
          setSelectedStep(remainingSteps.length > 0 ? remainingSteps[0] : null)
        }
      }
    } catch (error) {
      console.error('Error deleting step:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  if (!demo) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex justify-center items-center h-96">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Demo not found</h2>
            <p className="text-gray-600">The demo you're looking for doesn't exist or has been deleted.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Builder Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{demo.title}</h1>
            <p className="text-gray-600 mt-1">{demo.steps.length} steps • {demo.isPublished ? 'Published' : 'Draft'}</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsPreviewMode(!isPreviewMode)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                isPreviewMode
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {isPreviewMode ? 'Exit Preview' : 'Preview'}
            </button>
            
            <button
              onClick={() => handleSaveDemo({ ...demo, isPublished: !demo.isPublished })}
              disabled={saving}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                demo.isPublished
                  ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              {saving ? 'Saving...' : demo.isPublished ? 'Unpublish' : 'Publish'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Builder Interface */}
      <div className="flex h-[calc(100vh-140px)]">
        {/* Left Sidebar - Step List */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <StepList
            steps={demo.steps}
            selectedStep={selectedStep}
            onStepSelect={setSelectedStep}
            onStepCreate={handleStepCreate}
            onStepDelete={handleStepDelete}
          />
        </div>

        {/* Main Canvas Area */}
        <div className="flex-1 overflow-hidden">
          {isPreviewMode ? (
            <PreviewMode demo={demo} />
          ) : (
            <Canvas
              demo={demo}
              selectedStep={selectedStep}
              onStepUpdate={handleStepUpdate}
            />
          )}
        </div>

        {/* Right Sidebar - Step Editor */}
        <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
          {selectedStep ? (
            <StepForm
              step={selectedStep}
              onStepUpdate={handleStepUpdate}
            />
          ) : (
            <div className="p-6 text-center text-gray-500">
              <p>Select a step to edit its properties</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
