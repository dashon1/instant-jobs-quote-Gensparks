
'use client'

import { useEffect, useState } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import AnalyticsOverview from '../../components/analytics/AnalyticsOverview'

interface Demo {
  id: string
  title: string
  isPublished: boolean
  _count: { analytics: number }
}

export default function AnalyticsDashboard() {
  const [demos, setDemos] = useState<Demo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDemos()
  }, [])

  const fetchDemos = async () => {
    try {
      const response = await fetch('/api/demos')
      if (response.ok) {
        const data = await response.json()
        setDemos(data.filter((demo: Demo) => demo.isPublished))
      }
    } catch (error) {
      console.error('Error fetching demos:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
              <p className="text-gray-600">Track performance and engagement across all your demos</p>
            </div>

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : demos.length === 0 ? (
              <div className="text-center py-12">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No published demos</h3>
                  <p className="text-gray-600 mb-6">Publish some demos to start tracking analytics</p>
                  <a
                    href="/"
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Go to Dashboard
                  </a>
                </div>
              </div>
            ) : (
              <>
                {/* Overview Section */}
                <AnalyticsOverview demos={demos} />

                {/* Demos List */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Demo Performance</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {demos.map((demo) => (
                      <div
                        key={demo.id}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => window.location.href = `/analytics/${demo.id}`}
                      >
                        <h3 className="font-semibold text-gray-900 mb-2">{demo.title}</h3>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Total Views:</span>
                            <span className="font-medium">{demo._count.analytics}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Status:</span>
                            <span className="text-green-600 font-medium">Published</span>
                          </div>
                        </div>
                        
                        <button className="w-full mt-4 text-blue-600 hover:text-blue-700 text-sm font-medium">
                          View Detailed Analytics →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
