
'use client'

import { useState } from 'react'

interface DashboardOverviewProps {
  isFullscreen?: boolean
}

export default function DashboardOverview({ isFullscreen }: DashboardOverviewProps) {
  const [activeTab, setActiveTab] = useState('overview')

  // Sample data
  const projects = [
    { id: 1, name: 'Website Redesign', status: 'Active', progress: 75, team: 5, dueDate: '2025-09-15' },
    { id: 2, name: 'Mobile App', status: 'In Progress', progress: 45, team: 8, dueDate: '2025-10-30' },
    { id: 3, name: 'API Integration', status: 'Planning', progress: 15, team: 3, dueDate: '2025-11-20' },
  ]

  const recentActivity = [
    { id: 1, user: 'Sarah Chen', action: 'completed task "Design homepage mockup"', time: '2 minutes ago' },
    { id: 2, user: 'Mike Johnson', action: 'added comment on "User authentication"', time: '15 minutes ago' },
    { id: 3, user: 'Emily Davis', action: 'created new project "E-commerce Platform"', time: '1 hour ago' },
    { id: 4, user: 'David Wilson', action: 'uploaded file "requirements.pdf"', time: '2 hours ago' },
  ]

  const metrics = [
    { name: 'Total Projects', value: '24', change: '+12%', positive: true },
    { name: 'Active Tasks', value: '157', change: '+8%', positive: true },
    { name: 'Team Members', value: '18', change: '+3%', positive: true },
    { name: 'Completed This Week', value: '43', change: '+15%', positive: true },
  ]

  return (
    <div className={`${isFullscreen ? 'h-full' : 'min-h-screen'} bg-gray-100`}>
      {/* Main Dashboard Content */}
      <div className="max-w-7xl mx-auto p-6">
        
        {/* Welcome Header */}
        <div className="bg-white rounded-lg shadow-sm mb-6 p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Welcome back, Alex! 👋
              </h1>
              <p className="text-gray-600">
                Here's what's happening with your projects today.
              </p>
            </div>
            <div className="flex space-x-3">
              <button 
                id="notifications-btn"
                className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                </svg>
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  3
                </span>
              </button>
              <button 
                id="create-project-btn"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"
              >
                + New Project
              </button>
            </div>
          </div>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-600">{metric.name}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{metric.value}</p>
                </div>
                <span className={`text-sm font-medium ${
                  metric.positive ? 'text-green-600' : 'text-red-600'
                }`}>
                  {metric.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Projects Overview */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-900">Active Projects</h2>
                <button 
                  id="view-all-projects"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                >
                  View All
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {projects.map((project) => (
                  <div 
                    key={project.id} 
                    id={`project-${project.id}`}
                    className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{project.name}</h3>
                        <p className="text-sm text-gray-600">Due: {project.dueDate}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        project.status === 'Active' 
                          ? 'bg-green-100 text-green-800'
                          : project.status === 'In Progress'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    
                    <div className="mb-3">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">{project.team} team members</span>
                      <button className="text-blue-600 hover:text-blue-700 font-medium">
                        View Details →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex space-x-3">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-gray-600">
                        {activity.user.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">
                        <strong>{activity.user}</strong> {activity.action}
                      </p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <button 
                id="view-all-activity"
                className="w-full mt-4 text-center text-blue-600 hover:text-blue-700 text-sm font-medium py-2 hover:bg-blue-50 rounded-lg"
              >
                View All Activity
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {['overview', 'projects', 'team', 'reports'].map((tab) => (
                <button
                  key={tab}
                  id={`tab-${tab}`}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                    activeTab === tab
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="p-6">
            <div className="text-center py-8">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Content
              </h3>
              <p className="text-gray-600">
                This is where the {activeTab} content would be displayed in a real application.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
