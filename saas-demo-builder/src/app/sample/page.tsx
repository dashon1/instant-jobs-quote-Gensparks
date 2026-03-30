
'use client'

import Link from 'next/link'
import Header from '../../components/common/Header'

const scenarios = [
  {
    id: 'dashboard-overview',
    title: 'Dashboard Overview',
    description: 'Showcase the main dashboard with key metrics, charts, and navigation',
    features: ['Project metrics', 'Team activity', 'Recent notifications', 'Quick actions'],
    difficulty: 'Beginner',
    duration: '2-3 minutes'
  },
  {
    id: 'project-creation',
    title: 'Project Creation Flow',
    description: 'Walk users through creating a new project from start to finish',
    features: ['Project setup', 'Team assignment', 'Template selection', 'Initial configuration'],
    difficulty: 'Intermediate',
    duration: '3-4 minutes'
  },
  {
    id: 'team-collaboration',
    title: 'Team Collaboration',
    description: 'Demonstrate team features like task assignment and communication',
    features: ['Task management', 'Team chat', 'File sharing', 'Progress tracking'],
    difficulty: 'Advanced',
    duration: '4-5 minutes'
  },
  {
    id: 'analytics-reporting',
    title: 'Analytics & Reporting',
    description: 'Show how to generate and customize reports and analytics',
    features: ['Report generation', 'Data visualization', 'Custom filters', 'Export options'],
    difficulty: 'Advanced',
    duration: '3-4 minutes'
  }
]

export default function SampleScenarios() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Sample Demo Scenarios</h1>
          <p className="text-gray-600">
            Explore different SaaS workflows and features through interactive demo scenarios
          </p>
        </div>

        {/* Scenarios Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {scenarios.map((scenario) => (
            <div key={scenario.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">{scenario.title}</h3>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    scenario.difficulty === 'Beginner' 
                      ? 'bg-green-100 text-green-800'
                      : scenario.difficulty === 'Intermediate'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {scenario.difficulty}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4">{scenario.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Features included:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {scenario.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex justify-between items-center mb-6">
                  <span className="text-sm text-gray-500">Duration: {scenario.duration}</span>
                </div>
                
                <Link
                  href={`/sample/${scenario.id}`}
                  className="block w-full text-center bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Launch Demo
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-blue-50 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-2">About Sample Demos</h2>
          <p className="text-blue-800 mb-4">
            These sample scenarios demonstrate different SaaS workflows and features. They're perfect for:
          </p>
          <ul className="text-blue-800 space-y-2">
            <li className="flex items-start">
              <svg className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Testing the demo builder functionality
            </li>
            <li className="flex items-start">
              <svg className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Learning how to create effective product demos
            </li>
            <li className="flex items-start">
              <svg className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Understanding different demo patterns and best practices
            </li>
            <li className="flex items-start">
              <svg className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Getting inspiration for your own custom demos
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
