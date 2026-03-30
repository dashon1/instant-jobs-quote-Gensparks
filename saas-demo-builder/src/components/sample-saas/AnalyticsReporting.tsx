
'use client'

import { useState } from 'react'

interface AnalyticsReportingProps {
  isFullscreen?: boolean
}

export default function AnalyticsReporting({ isFullscreen }: AnalyticsReportingProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('30d')
  const [selectedMetric, setSelectedMetric] = useState('overview')

  // Sample analytics data
  const metrics = [
    { name: 'Total Users', value: '12,847', change: '+23%', positive: true },
    { name: 'Active Projects', value: '156', change: '+8%', positive: true },
    { name: 'Tasks Completed', value: '2,394', change: '+15%', positive: true },
    { name: 'Team Productivity', value: '87%', change: '-2%', positive: false },
  ]

  const chartData = [
    { name: 'Jan', users: 400, projects: 24, tasks: 240 },
    { name: 'Feb', users: 300, projects: 18, tasks: 180 },
    { name: 'Mar', users: 500, projects: 32, tasks: 320 },
    { name: 'Apr', users: 780, projects: 45, tasks: 450 },
    { name: 'May', users: 890, projects: 52, tasks: 520 },
    { name: 'Jun', users: 1200, projects: 68, tasks: 680 },
  ]

  const topProjects = [
    { name: 'Website Redesign', completion: 85, team: 8, tasks: 24 },
    { name: 'Mobile App Development', completion: 62, team: 12, tasks: 38 },
    { name: 'API Integration', completion: 40, team: 6, tasks: 15 },
    { name: 'Marketing Campaign', completion: 95, team: 4, tasks: 12 },
  ]

  const teamPerformance = [
    { name: 'Sarah Chen', tasksCompleted: 28, efficiency: 92, avatar: 'SC' },
    { name: 'Mike Johnson', tasksCompleted: 34, efficiency: 88, avatar: 'MJ' },
    { name: 'Emily Davis', tasksCompleted: 19, efficiency: 95, avatar: 'ED' },
    { name: 'David Wilson', tasksCompleted: 25, efficiency: 85, avatar: 'DW' },
  ]

  return (
    <div className={`${isFullscreen ? 'h-full' : 'min-h-screen'} bg-gray-100`}>
      <div className="max-w-7xl mx-auto p-6">
        
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Analytics & Reporting</h1>
              <p className="text-gray-600 mt-1">Track performance and generate insights</p>
            </div>
            <div className="flex space-x-3">
              <select
                id="period-selector"
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 90 days</option>
                <option value="1y">Last year</option>
              </select>
              <button 
                id="export-report-btn"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium"
              >
                Export Report
              </button>
              <button 
                id="schedule-report-btn"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"
              >
                Schedule Report
              </button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {metrics.map((metric, index) => (
            <div 
              key={index} 
              id={`metric-${metric.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-sm font-medium text-gray-600">{metric.name}</h3>
                <span className={`text-sm font-medium ${
                  metric.positive ? 'text-green-600' : 'text-red-600'
                }`}>
                  {metric.change}
                </span>
              </div>
              <p className="text-3xl font-bold text-gray-900">{metric.value}</p>
              <div className="mt-2">
                <div className={`w-full h-1 rounded-full ${
                  metric.positive ? 'bg-green-200' : 'bg-red-200'
                }`}>
                  <div 
                    className={`h-1 rounded-full ${
                      metric.positive ? 'bg-green-600' : 'bg-red-600'
                    }`}
                    style={{ width: '75%' }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          
          {/* Chart Area */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-900">Trends Overview</h2>
                <div className="flex space-x-2">
                  {['overview', 'users', 'projects', 'tasks'].map((tab) => (
                    <button
                      key={tab}
                      id={`chart-tab-${tab}`}
                      onClick={() => setSelectedMetric(tab)}
                      className={`px-3 py-1 text-sm rounded-lg font-medium capitalize ${
                        selectedMetric === tab
                          ? 'bg-blue-100 text-blue-700'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-6">
              {/* Simplified chart representation */}
              <div className="space-y-4">
                {chartData.map((data, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <span className="w-8 text-sm text-gray-600">{data.name}</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-4 relative overflow-hidden">
                      <div 
                        className="bg-blue-600 h-4 rounded-full transition-all duration-300"
                        style={{ width: `${(data.users / 1200) * 100}%` }}
                      ></div>
                      <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                        {selectedMetric === 'users' ? data.users : 
                         selectedMetric === 'projects' ? data.projects :
                         selectedMetric === 'tasks' ? data.tasks : data.users}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 flex justify-center">
                <button 
                  id="view-detailed-chart"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  View Detailed Chart →
                </button>
              </div>
            </div>
          </div>

          {/* Filters & Options */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Report Filters</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date Range
                  </label>
                  <select 
                    id="date-range-filter"
                    className="w-full p-2 border border-gray-300 rounded-lg"
                  >
                    <option>Last 30 days</option>
                    <option>Last 60 days</option>
                    <option>Last 90 days</option>
                    <option>Custom range</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Project Status
                  </label>
                  <div className="space-y-2">
                    {['All Projects', 'Active', 'Completed', 'On Hold'].map((status) => (
                      <label key={status} className="flex items-center">
                        <input 
                          type="checkbox" 
                          defaultChecked={status === 'All Projects'}
                          className="mr-2"
                        />
                        <span className="text-sm text-gray-700">{status}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Team Members
                  </label>
                  <select 
                    id="team-filter"
                    className="w-full p-2 border border-gray-300 rounded-lg"
                  >
                    <option>All team members</option>
                    <option>Sarah Chen</option>
                    <option>Mike Johnson</option>
                    <option>Emily Davis</option>
                    <option>David Wilson</option>
                  </select>
                </div>
              </div>
              
              <button 
                id="apply-filters-btn"
                className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium"
              >
                Apply Filters
              </button>
            </div>

            {/* Quick Insights */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Insights</h3>
              <div className="space-y-3">
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>📈 Trending Up:</strong> Task completion rate increased by 15% this month
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>⚠️ Attention:</strong> 3 projects are approaching deadlines
                  </p>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>💡 Tip:</strong> Team productivity peaks on Tuesdays and Wednesdays
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Top Projects */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Top Performing Projects</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {topProjects.map((project, index) => (
                  <div 
                    key={index} 
                    id={`top-project-${index + 1}`}
                    className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                  >
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{project.name}</h4>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-sm text-gray-600">{project.team} team members</span>
                        <span className="text-sm text-gray-600">{project.tasks} tasks</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-semibold text-green-600">{project.completion}%</span>
                      <div className="w-16 h-2 bg-gray-200 rounded-full mt-1">
                        <div 
                          className="h-2 bg-green-600 rounded-full"
                          style={{ width: `${project.completion}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Team Performance */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Team Performance</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {teamPerformance.map((member, index) => (
                  <div 
                    key={index}
                    id={`team-performance-${index + 1}`}
                    className="flex items-center space-x-4 p-3 border border-gray-200 rounded-lg"
                  >
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-700">{member.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{member.name}</h4>
                      <p className="text-sm text-gray-600">{member.tasksCompleted} tasks completed</p>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-semibold text-blue-600">{member.efficiency}%</span>
                      <p className="text-xs text-gray-500">Efficiency</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <button 
                id="detailed-team-report"
                className="w-full mt-4 text-center text-blue-600 hover:text-blue-700 text-sm font-medium py-2 hover:bg-blue-50 rounded-lg"
              >
                View Detailed Team Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
