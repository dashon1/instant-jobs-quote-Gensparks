
'use client'

interface AnalyticsData {
  totalViews: number
  completions: number
  completionRate: number
  period: string
}

interface AnalyticsMetricsProps {
  analytics: AnalyticsData
}

export default function AnalyticsMetrics({ analytics }: AnalyticsMetricsProps) {
  const avgSessionTime = '2m 34s' // This would come from actual analytics data
  const bounceRate = Math.round((1 - analytics.completionRate / 100) * 100)
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      
      {/* Total Views */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-600">Total Views</h3>
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
        </div>
        <p className="text-3xl font-bold text-gray-900">{analytics.totalViews.toLocaleString()}</p>
        <div className="mt-2 flex items-center text-sm">
          <span className="text-green-600 font-medium">+15%</span>
          <span className="text-gray-500 ml-1">vs last {analytics.period}</span>
        </div>
      </div>

      {/* Completions */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-600">Completions</h3>
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <p className="text-3xl font-bold text-gray-900">{analytics.completions.toLocaleString()}</p>
        <div className="mt-2 flex items-center text-sm">
          <span className="text-green-600 font-medium">+8%</span>
          <span className="text-gray-500 ml-1">vs last {analytics.period}</span>
        </div>
      </div>

      {/* Completion Rate */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-600">Completion Rate</h3>
          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
        </div>
        <p className="text-3xl font-bold text-gray-900">{analytics.completionRate.toFixed(1)}%</p>
        <div className="mt-2 flex items-center text-sm">
          <span className={`font-medium ${analytics.completionRate > 70 ? 'text-green-600' : 'text-yellow-600'}`}>
            {analytics.completionRate > 70 ? 'Excellent' : 'Good'}
          </span>
          <span className="text-gray-500 ml-1">performance</span>
        </div>
      </div>

      {/* Average Session Time */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-600">Avg Session Time</h3>
          <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
        <p className="text-3xl font-bold text-gray-900">{avgSessionTime}</p>
        <div className="mt-2 flex items-center text-sm">
          <span className="text-green-600 font-medium">+12%</span>
          <span className="text-gray-500 ml-1">vs last {analytics.period}</span>
        </div>
      </div>
    </div>
  )
}
