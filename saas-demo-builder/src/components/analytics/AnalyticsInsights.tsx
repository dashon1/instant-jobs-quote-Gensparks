
'use client'

interface AnalyticsData {
  totalViews: number
  completions: number
  completionRate: number
  dailyViews: Record<string, number>
  stepViews: Record<string, number>
}

interface Demo {
  id: string
  title: string
  steps: Step[]
}

interface Step {
  id: string
  title: string
  order: number
}

interface AnalyticsInsightsProps {
  analytics: AnalyticsData
  demo: Demo
}

export default function AnalyticsInsights({ analytics, demo }: AnalyticsInsightsProps) {
  // Calculate insights
  const stepDropoffRates = demo.steps
    .sort((a, b) => a.order - b.order)
    .map((step, index) => {
      const currentViews = analytics.stepViews[step.id] || 0
      const previousViews = index === 0 ? analytics.totalViews : (analytics.stepViews[demo.steps[index - 1]?.id] || 0)
      const dropoffRate = previousViews > 0 ? ((previousViews - currentViews) / previousViews) * 100 : 0
      return {
        step,
        dropoffRate,
        views: currentViews
      }
    })

  const highestDropoffStep = stepDropoffRates.reduce((max, current) => 
    current.dropoffRate > max.dropoffRate ? current : max,
    stepDropoffRates[0] || { step: null, dropoffRate: 0 }
  )

  const dailyViewsArray = Object.values(analytics.dailyViews || {})
  const avgDailyViews = dailyViewsArray.length > 0 
    ? Math.round(dailyViewsArray.reduce((sum, views) => sum + views, 0) / dailyViewsArray.length)
    : 0

  const peakDay = Object.entries(analytics.dailyViews || {})
    .reduce((max, [date, views]) => views > max.views ? { date, views } : max, { date: '', views: 0 })

  const getInsights = () => {
    const insights = []

    // Completion rate insights
    if (analytics.completionRate > 80) {
      insights.push({
        type: 'positive',
        title: 'Excellent Completion Rate',
        message: `Your demo has an outstanding ${analytics.completionRate.toFixed(1)}% completion rate, which is well above the industry average of 65%.`,
        action: 'Consider using this demo as a template for others.'
      })
    } else if (analytics.completionRate < 50) {
      insights.push({
        type: 'negative',
        title: 'Low Completion Rate',
        message: `Only ${analytics.completionRate.toFixed(1)}% of users complete your demo. This suggests the demo may be too long or complex.`,
        action: 'Review your demo steps and consider simplifying the flow.'
      })
    }

    // Step dropoff insights
    if (highestDropoffStep.dropoffRate > 30) {
      insights.push({
        type: 'warning',
        title: 'High Dropoff at Step',
        message: `Step ${highestDropoffStep.step?.order} has a ${highestDropoffStep.dropoffRate.toFixed(1)}% dropoff rate, which is unusually high.`,
        action: `Review "${highestDropoffStep.step?.title}" for clarity and engagement.`
      })
    }

    // View trends
    if (peakDay.views > avgDailyViews * 2) {
      insights.push({
        type: 'positive',
        title: 'Peak Performance Day',
        message: `Your demo received ${peakDay.views} views on ${new Date(peakDay.date).toLocaleDateString()}, significantly higher than your average of ${avgDailyViews} daily views.`,
        action: 'Analyze what drove traffic on this day to replicate the success.'
      })
    }

    // Demo length insights
    if (demo.steps.length > 8) {
      insights.push({
        type: 'warning',
        title: 'Demo Length Concern',
        message: `Your demo has ${demo.steps.length} steps, which may be too long for some users.`,
        action: 'Consider breaking it into multiple shorter demos or adding optional steps.'
      })
    }

    // Low traffic insights
    if (analytics.totalViews < 10) {
      insights.push({
        type: 'neutral',
        title: 'Getting Started',
        message: 'Your demo is new and building traction. Focus on promoting it to get more meaningful analytics.',
        action: 'Share the embed code on your website, blog, and social media.'
      })
    }

    return insights
  }

  const insights = getInsights()

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'positive':
        return (
          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      case 'negative':
        return (
          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      case 'warning':
        return (
          <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        )
      default:
        return (
          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
    }
  }

  const getInsightBgColor = (type: string) => {
    switch (type) {
      case 'positive': return 'bg-green-50 border-green-200'
      case 'negative': return 'bg-red-50 border-red-200'
      case 'warning': return 'bg-yellow-50 border-yellow-200'
      default: return 'bg-blue-50 border-blue-200'
    }
  }

  return (
    <div className="space-y-8">
      
      {/* AI-Generated Insights */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Performance Insights</h2>
        
        {insights.length === 0 ? (
          <div className="text-center py-8">
            <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <p className="text-gray-600">Keep collecting data to generate meaningful insights about your demo performance.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {insights.map((insight, index) => (
              <div key={index} className={`border rounded-lg p-4 ${getInsightBgColor(insight.type)}`}>
                <div className="flex items-start space-x-3">
                  {getInsightIcon(insight.type)}
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">{insight.title}</h3>
                    <p className="text-gray-700 text-sm mb-2">{insight.message}</p>
                    <p className="text-gray-600 text-sm font-medium">💡 {insight.action}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Benchmarks */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Industry Benchmarks</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Completion Rate Benchmark */}
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 relative">
              <svg className="w-24 h-24 transform -rotate-90">
                <circle cx="48" cy="48" r="40" stroke="#e5e7eb" strokeWidth="8" fill="transparent" />
                <circle 
                  cx="48" 
                  cy="48" 
                  r="40" 
                  stroke="#3B82F6" 
                  strokeWidth="8" 
                  fill="transparent"
                  strokeDasharray={`${(analytics.completionRate / 100) * 251.2} 251.2`}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-gray-900">
                {analytics.completionRate.toFixed(0)}%
              </span>
            </div>
            <h3 className="font-medium text-gray-900 mb-1">Completion Rate</h3>
            <p className="text-sm text-gray-600">Industry avg: 65%</p>
            <p className={`text-xs font-medium ${analytics.completionRate > 65 ? 'text-green-600' : 'text-red-600'}`}>
              {analytics.completionRate > 65 ? 'Above average' : 'Below average'}
            </p>
          </div>

          {/* Average Steps */}
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-purple-600">{demo.steps.length}</span>
            </div>
            <h3 className="font-medium text-gray-900 mb-1">Total Steps</h3>
            <p className="text-sm text-gray-600">Industry avg: 5-7</p>
            <p className={`text-xs font-medium ${
              demo.steps.length >= 5 && demo.steps.length <= 7 ? 'text-green-600' : 'text-yellow-600'
            }`}>
              {demo.steps.length >= 5 && demo.steps.length <= 7 ? 'Optimal length' : 'Consider adjusting'}
            </p>
          </div>

          {/* Engagement Score */}
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-green-600">
                {Math.round((analytics.completionRate + (analytics.totalViews > 0 ? 50 : 0)) / 2)}
              </span>
            </div>
            <h3 className="font-medium text-gray-900 mb-1">Engagement Score</h3>
            <p className="text-sm text-gray-600">Based on completion & views</p>
            <p className="text-xs font-medium text-green-600">Good performance</p>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Optimization Recommendations</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-2">📈 Increase Engagement</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Add interactive elements to key steps</li>
              <li>• Use compelling visuals and animations</li>
              <li>• Keep each step focused and concise</li>
            </ul>
          </div>
          
          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-2">🎯 Improve Targeting</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Share on relevant community forums</li>
              <li>• Add to product documentation</li>
              <li>• Include in onboarding emails</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
