
'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Header from '../../../components/common/Header'
import AnalyticsCharts from '../../../components/analytics/AnalyticsCharts'
import AnalyticsMetrics from '../../../components/analytics/AnalyticsMetrics'
import AnalyticsInsights from '../../../components/analytics/AnalyticsInsights'

interface Demo {
  id: string
  title: string
  description?: string
  steps: Step[]
}

interface Step {
  id: string
  title: string
  order: number
}

interface AnalyticsData {
  totalViews: number
  completions: number
  completionRate: number
  dailyViews: Record<string, number>
  stepViews: Record<string, number>
  period: string
}

export default function DemoAnalytics() {
  const params = useParams()
  const [demo, setDemo] = useState<Demo | null>(null)
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [period, setPeriod] = useState('30d')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.demoId) {
      fetchDemo(params.demoId as string)
      fetchAnalytics(params.demoId as string, period)
    }
  }, [params.demoId, period])

  const fetchDemo = async (demoId: string) => {
    try {
      const response = await fetch(`/api/demos/${demoId}`)
      if (response.ok) {
        const data = await response.json()
        setDemo(data)
      }
    } catch (error) {
      console.error('Error fetching demo:', error)
    }
  }

  const fetchAnalytics = async (demoId: string, selectedPeriod: string) => {
    try {
      const response = await fetch(`/api/analytics/${demoId}?period=${selectedPeriod}`)
      if (response.ok) {
        const data = await response.json()
        setAnalytics(data)
      }
    } catch (error) {
      console.error('Error fetching analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleExport = async () => {
    try {
      const response = await fetch(`/api/analytics/${params.demoId}/export`)
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.style.display = 'none'
        a.href = url
        a.download = `${demo?.title || 'demo'}-analytics.csv`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
      }
    } catch (error) {
      console.error('Error exporting analytics:', error)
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

  if (!demo || !analytics) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex justify-center items-center h-96">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Demo not found</h2>
            <p className="text-gray-600">The demo you're looking for doesn't exist or you don't have access to it.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{demo.title}</h1>
              <p className="text-gray-600 mt-1">Analytics and performance insights</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <select
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="1d">Last 24 hours</option>
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
              </select>
              
              <button
                onClick={handleExport}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium"
              >
                Export Data
              </button>
              
              <a
                href={`/builder/${demo.id}`}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"
              >
                Edit Demo
              </a>
            </div>
          </div>
        </div>

        {/* Metrics Overview */}
        <AnalyticsMetrics analytics={analytics} />

        {/* Charts */}
        <AnalyticsCharts analytics={analytics} demo={demo} />

        {/* Insights */}
        <AnalyticsInsights analytics={analytics} demo={demo} />
      </div>
    </div>
  )
}
