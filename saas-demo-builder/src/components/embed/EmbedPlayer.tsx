
'use client'

import { useState, useEffect } from 'react'

interface Demo {
  id: string
  title: string
  steps: Step[]
  brand?: Brand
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

interface Brand {
  primaryColor: string
  secondaryColor: string
  accentColor: string
  textColor: string
  backgroundColor: string
  fontFamily: string
  logoUrl?: string
  tooltipBorderRadius: number
  tooltipShadow: boolean
}

interface EmbedPlayerProps {
  demo: Demo
  theme: string
  autoStart: boolean
}

export default function EmbedPlayer({ demo, theme, autoStart }: EmbedPlayerProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(autoStart)
  const [sessionId] = useState(() => `embed_${Date.now()}_${Math.random()}`)

  const sortedSteps = demo.steps.sort((a, b) => a.order - b.order)
  const currentStep = sortedSteps[currentStepIndex]

  // Analytics tracking
  const trackEvent = async (eventType: string, data?: any) => {
    try {
      await fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          demoId: demo.id,
          sessionId,
          eventType,
          stepId: currentStep?.id,
          data
        })
      })
    } catch (error) {
      // Silent fail for analytics
    }
  }

  useEffect(() => {
    // Track demo start
    trackEvent('DEMO_START')
    
    return () => {
      // Track demo end on unmount
      trackEvent('DEMO_END')
    }
  }, [])

  useEffect(() => {
    if (currentStep && isPlaying) {
      // Track step view
      trackEvent('STEP_VIEW')
    }
  }, [currentStepIndex, isPlaying])

  useEffect(() => {
    if (isPlaying && currentStep?.autoAdvance) {
      const timer = setTimeout(() => {
        handleNext()
      }, currentStep.advanceDelay || 3000)

      return () => clearTimeout(timer)
    }
  }, [currentStepIndex, isPlaying, currentStep])

  const handleStart = () => {
    setCurrentStepIndex(0)
    setIsPlaying(true)
    trackEvent('INTERACTION', { action: 'start' })
  }

  const handleStop = () => {
    setIsPlaying(false)
    trackEvent('INTERACTION', { action: 'stop' })
  }

  const handleNext = () => {
    if (currentStepIndex < sortedSteps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1)
      trackEvent('STEP_COMPLETE')
    } else {
      setIsPlaying(false)
      trackEvent('DEMO_END')
    }
  }

  const handlePrevious = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1)
      trackEvent('INTERACTION', { action: 'previous' })
    }
  }

  const handleStepClick = (index: number) => {
    setCurrentStepIndex(index)
    trackEvent('INTERACTION', { action: 'jump_to_step', stepIndex: index })
  }

  // Apply theme and brand styling
  const getThemeClasses = () => {
    if (theme === 'dark') {
      return {
        background: 'bg-gray-900',
        card: 'bg-gray-800 border-gray-700',
        text: 'text-white',
        textSecondary: 'text-gray-300',
        button: 'bg-blue-600 hover:bg-blue-700',
        buttonSecondary: 'bg-gray-700 hover:bg-gray-600'
      }
    }
    
    return {
      background: 'bg-gray-100',
      card: 'bg-white border-gray-200',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      button: 'bg-blue-600 hover:bg-blue-700',
      buttonSecondary: 'bg-gray-200 hover:bg-gray-300 text-gray-700'
    }
  }

  const themeClasses = getThemeClasses()

  const getBrandStyles = () => {
    if (demo.brand) {
      return {
        '--primary-color': demo.brand.primaryColor,
        '--accent-color': demo.brand.accentColor,
        '--text-color': demo.brand.textColor,
        '--bg-color': demo.brand.backgroundColor,
        '--font-family': demo.brand.fontFamily,
        '--border-radius': `${demo.brand.tooltipBorderRadius}px`
      } as React.CSSProperties
    }
    return {}
  }

  if (!isPlaying && !autoStart) {
    return (
      <div className={`min-h-screen ${themeClasses.background} flex items-center justify-center`} style={getBrandStyles()}>
        <div className={`${themeClasses.card} rounded-lg shadow-lg border p-8 max-w-md mx-4 text-center`}>
          {demo.brand?.logoUrl && (
            <img 
              src={demo.brand.logoUrl} 
              alt="Logo" 
              className="mx-auto mb-4"
              style={{ maxWidth: '120px', maxHeight: '40px' }}
            />
          )}
          
          <h2 className={`text-2xl font-bold ${themeClasses.text} mb-4`}>{demo.title}</h2>
          <p className={`${themeClasses.textSecondary} mb-6`}>
            Interactive demo with {sortedSteps.length} steps
          </p>
          
          <button
            onClick={handleStart}
            className={`${themeClasses.button} text-white px-8 py-3 rounded-lg font-medium text-lg transition-colors`}
          >
            Start Demo
          </button>
        </div>
      </div>
    )
  }

  if (!currentStep) {
    return (
      <div className={`min-h-screen ${themeClasses.background} flex items-center justify-center`}>
        <div className={`${themeClasses.card} rounded-lg shadow-lg border p-8 max-w-md mx-4 text-center`}>
          <h2 className={`text-xl font-bold ${themeClasses.text} mb-4`}>Demo Complete!</h2>
          <p className={`${themeClasses.textSecondary} mb-6`}>
            Thank you for viewing our demo.
          </p>
          <button
            onClick={handleStart}
            className={`${themeClasses.button} text-white px-6 py-2 rounded-lg font-medium transition-colors`}
          >
            Restart Demo
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen ${themeClasses.background} relative`} style={getBrandStyles()}>
      
      {/* Step Progress */}
      <div className="absolute top-4 left-4 right-4 z-10">
        <div className={`${themeClasses.card} rounded-lg shadow-sm border p-4`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm font-medium ${themeClasses.text}`}>
              Step {currentStepIndex + 1} of {sortedSteps.length}
            </span>
            <button
              onClick={handleStop}
              className={`${themeClasses.buttonSecondary} px-3 py-1 rounded text-sm font-medium transition-colors`}
            >
              Exit
            </button>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStepIndex + 1) / sortedSteps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Step Progress Dots */}
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex space-x-2">
          {sortedSteps.map((step, index) => (
            <button
              key={step.id}
              onClick={() => handleStepClick(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentStepIndex
                  ? 'bg-blue-600'
                  : index < currentStepIndex
                  ? 'bg-green-500'
                  : 'bg-gray-300'
              }`}
              title={`Step ${step.order}: ${step.title}`}
            />
          ))}
        </div>
      </div>

      {/* Main Demo Content */}
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20">
        <div 
          className={`${themeClasses.card} rounded-lg shadow-xl border p-6 max-w-lg mx-4`}
          style={{ 
            borderRadius: demo.brand?.tooltipBorderRadius || 8,
            boxShadow: demo.brand?.tooltipShadow ? '0 20px 25px -5px rgba(0, 0, 0, 0.1)' : 'none'
          }}
        >
          {/* Step Header */}
          <div className="flex justify-between items-start mb-4">
            <h3 className={`text-xl font-semibold ${themeClasses.text}`}>
              {currentStep.title}
            </h3>
            <div className={`text-sm ${themeClasses.textSecondary}`}>
              {currentStepIndex + 1}/{sortedSteps.length}
            </div>
          </div>
          
          {/* Step Content */}
          <div 
            className={`${themeClasses.textSecondary} mb-6 leading-relaxed`}
            dangerouslySetInnerHTML={{ __html: currentStep.content }}
          />
          
          {/* Navigation Controls */}
          <div className="flex justify-between items-center">
            <button
              onClick={handlePrevious}
              disabled={currentStepIndex === 0}
              className={`${themeClasses.buttonSecondary} px-4 py-2 rounded font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              Previous
            </button>
            
            <div className="flex space-x-2">
              <button
                onClick={handleStop}
                className={`${themeClasses.buttonSecondary} px-4 py-2 rounded font-medium transition-colors`}
              >
                Skip
              </button>
              
              {currentStepIndex < sortedSteps.length - 1 ? (
                <button
                  onClick={handleNext}
                  className={`${themeClasses.button} text-white px-6 py-2 rounded font-medium transition-colors`}
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleStop}
                  className="bg-green-600 text-white px-6 py-2 rounded font-medium hover:bg-green-700 transition-colors"
                >
                  Complete
                </button>
              )}
            </div>
          </div>
          
          {/* Auto-advance indicator */}
          {currentStep.autoAdvance && (
            <div className="mt-4 text-center">
              <p className={`text-xs ${themeClasses.textSecondary}`}>
                Auto-advancing in {(currentStep.advanceDelay || 3000) / 1000} seconds...
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Sample Background Content */}
      <div className="p-8 opacity-30">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Sample Application</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-gray-100 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Feature {i}</h3>
                  <p className="text-gray-600">This is a sample feature in the background.</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
