
'use client'

import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import Header from '../../../components/common/Header'
import DashboardOverview from '../../../components/sample-saas/DashboardOverview'
import ProjectCreationFlow from '../../../components/sample-saas/ProjectCreationFlow'
import TeamCollaboration from '../../../components/sample-saas/TeamCollaboration'
import AnalyticsReporting from '../../../components/sample-saas/AnalyticsReporting'

const scenarios = {
  'dashboard-overview': {
    title: 'Dashboard Overview',
    component: DashboardOverview
  },
  'project-creation': {
    title: 'Project Creation Flow',
    component: ProjectCreationFlow
  },
  'team-collaboration': {
    title: 'Team Collaboration',
    component: TeamCollaboration
  },
  'analytics-reporting': {
    title: 'Analytics & Reporting',
    component: AnalyticsReporting
  }
}

export default function SampleScenario() {
  const params = useParams()
  const [isFullscreen, setIsFullscreen] = useState(false)
  
  const scenarioId = params.scenario as string
  const scenario = scenarios[scenarioId as keyof typeof scenarios]

  useEffect(() => {
    // Track analytics for sample demo views
    if (scenarioId) {
      fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          demoId: `sample-${scenarioId}`,
          sessionId: `sample_${Date.now()}_${Math.random()}`,
          eventType: 'DEMO_START',
          data: { scenario: scenarioId }
        })
      }).catch(() => {}) // Silent fail for analytics
    }
  }, [scenarioId])

  if (!scenario) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex justify-center items-center h-96">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Scenario not found</h2>
            <p className="text-gray-600">The demo scenario you're looking for doesn't exist.</p>
          </div>
        </div>
      </div>
    )
  }

  const ScenarioComponent = scenario.component

  return (
    <div className={`${isFullscreen ? 'fixed inset-0 z-50' : 'min-h-screen'} bg-gray-50`}>
      {!isFullscreen && <Header />}
      
      {/* Demo Controls */}
      <div className={`${isFullscreen ? 'absolute top-4 right-4 z-10' : 'bg-white border-b border-gray-200 px-6 py-4'}`}>
        <div className="flex justify-between items-center">
          {!isFullscreen && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{scenario.title}</h1>
              <p className="text-gray-600 mt-1">Interactive sample demo scenario</p>
            </div>
          )}
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 font-medium"
            >
              {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            </button>
            
            <button
              onClick={() => window.history.back()}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"
            >
              Back to Scenarios
            </button>
          </div>
        </div>
      </div>

      {/* Scenario Content */}
      <div className={isFullscreen ? 'h-full' : 'flex-1'}>
        <ScenarioComponent isFullscreen={isFullscreen} />
      </div>
    </div>
  )
}
