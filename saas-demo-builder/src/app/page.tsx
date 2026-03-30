
'use client'

import { useEffect, useState } from 'react'
import Header from '../components/common/Header'
import Sidebar from '../components/common/Sidebar'
import DemoCard from '../components/common/DemoCard'
import { useDemoContext } from '../context/DemoContext'

interface Demo {
  id: string
  title: string
  description?: string
  isPublished: boolean
  createdAt: string
  updatedAt: string
  steps: any[]
  _count: { analytics: number }
}

export default function Dashboard() {
  const [demos, setDemos] = useState<Demo[]>([])
  const [loading, setLoading] = useState(true)
  const { refreshDemos } = useDemoContext()

  useEffect(() => {
    fetchDemos()
  }, [refreshDemos])

  const fetchDemos = async () => {
    try {
      const response = await fetch('/api/demos')
      if (response.ok) {
        const data = await response.json()
        setDemos(data)
      }
    } catch (error) {
      console.error('Error fetching demos:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateDemo = async () => {
    const title = prompt('Enter demo title:')
    if (!title) return

    try {
      const response = await fetch('/api/demos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          userId: 'demo-user', // In a real app, this would come from auth
          description: ''
        })
      })

      if (response.ok) {
        fetchDemos()
      }
    } catch (error) {
      console.error('Error creating demo:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">My Demos</h1>
                <p className="text-gray-600 mt-2">Create and manage your interactive product demos</p>
              </div>
              <button
                onClick={handleCreateDemo}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                + Create Demo
              </button>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Total Demos</h3>
                <p className="text-3xl font-bold text-gray-900">{demos.length}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Published</h3>
                <p className="text-3xl font-bold text-green-600">{demos.filter(d => d.isPublished).length}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Total Views</h3>
                <p className="text-3xl font-bold text-blue-600">{demos.reduce((acc, d) => acc + d._count.analytics, 0)}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Avg Steps</h3>
                <p className="text-3xl font-bold text-purple-600">
                  {demos.length > 0 ? Math.round(demos.reduce((acc, d) => acc + d.steps.length, 0) / demos.length) : 0}
                </p>
              </div>
            </div>

            {/* Demos Grid */}
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : demos.length === 0 ? (
              <div className="text-center py-12">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No demos yet</h3>
                  <p className="text-gray-600 mb-6">Get started by creating your first interactive demo</p>
                  <button
                    onClick={handleCreateDemo}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Create Your First Demo
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {demos.map((demo) => (
                  <DemoCard key={demo.id} demo={demo} onRefresh={fetchDemos} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
