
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

interface AnalyticsChartsProps {
  analytics: AnalyticsData
  demo: Demo
}

export default function AnalyticsCharts({ analytics, demo }: AnalyticsChartsProps) {
  // Transform daily views data for chart
  const dailyViewsData = Object.entries(analytics.dailyViews || {})
    .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
    .slice(-7) // Last 7 days
    .map(([date, views]) => ({
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      views
    }))

  // Transform step views data
  const stepPerformanceData = demo.steps
    .sort((a, b) => a.order - b.order)
    .map(step => ({
      step: `Step ${step.order}`,
      title: step.title,
      views: analytics.stepViews[step.id] || 0
    }))

  const maxViews = Math.max(...dailyViewsData.map(d => d.views), 1)
  const maxStepViews = Math.max(...stepPerformanceData.map(d => d.views), 1)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      
      {/* Daily Views Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Daily Views Trend</h2>
          <div className="text-sm text-gray-500">Last 7 days</div>
        </div>
        
        <div className="space-y-4">
          {dailyViewsData.map((data, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="w-12 text-sm text-gray-600">{data.date}</div>
              <div className="flex-1 bg-gray-200 rounded-full h-6 relative overflow-hidden">
                <div 
                  className="bg-blue-500 h-6 rounded-full transition-all duration-300"
                  style={{ width: `${(data.views / maxViews) * 100}%` }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                  {data.views}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 flex items-center justify-between text-sm text-gray-500">
          <span>Total: {dailyViewsData.reduce((sum, d) => sum + d.views, 0)} views</span>
          <span>Peak: {Math.max(...dailyViewsData.map(d => d.views))} views</span>
        </div>
      </div>

      {/* Step Performance Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Step Performance</h2>
          <div className="text-sm text-gray-500">Completion rates</div>
        </div>
        
        <div className="space-y-3">
          {stepPerformanceData.map((step, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-900">{step.step}</span>
                <span className="text-sm text-gray-600">{step.views} views</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full transition-all duration-300 ${
                      index === 0 ? 'bg-green-500' :
                      index === 1 ? 'bg-blue-500' :
                      index === 2 ? 'bg-yellow-500' :
                      'bg-purple-500'
                    }`}
                    style={{ width: `${(step.views / maxStepViews) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-gray-500 w-12">
                  {maxStepViews > 0 ? Math.round((step.views / maxStepViews) * 100) : 0}%
                </span>
              </div>
              <p className="text-xs text-gray-500 truncate">{step.title}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h4 className="text-sm font-medium text-blue-900 mb-1">Insight</h4>
          <p className="text-sm text-blue-800">
            {stepPerformanceData.length > 0 && stepPerformanceData[0].views > 0
              ? `${Math.round((stepPerformanceData[stepPerformanceData.length - 1]?.views || 0) / stepPerformanceData[0].views * 100)}% of users complete the entire demo`
              : 'No step completion data available yet'
            }
          </p>
        </div>
      </div>
    </div>
  )
}
