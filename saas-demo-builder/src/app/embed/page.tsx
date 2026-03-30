
'use client'

import { useEffect, useState } from 'react'
import Header from '../../components/common/Header'
import EmbedCodeGenerator from '../../components/embed/EmbedCodeGenerator'

interface Demo {
  id: string
  title: string
  description?: string
  isPublished: boolean
  steps: any[]
}

export default function EmbedGenerator() {
  const [demos, setDemos] = useState<Demo[]>([])
  const [selectedDemo, setSelectedDemo] = useState<Demo | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDemos()
  }, [])

  const fetchDemos = async () => {
    try {
      const response = await fetch('/api/demos')
      if (response.ok) {
        const data = await response.json()
        const publishedDemos = data.filter((demo: Demo) => demo.isPublished)
        setDemos(publishedDemos)
        if (publishedDemos.length > 0) {
          setSelectedDemo(publishedDemos[0])
        }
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
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Embed Code Generator</h1>
          <p className="text-gray-600">
            Generate embed codes to add interactive demos to your website
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : demos.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <h3 className="text-lg font-medium text-gray-900 mb-2">No published demos</h3>
              <p className="text-gray-600 mb-6">You need to publish at least one demo to generate embed codes</p>
              <a
                href="/builder"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Create Your First Demo
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* Demo Selection */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Demo</h2>
                <div className="space-y-3">
                  {demos.map((demo) => (
                    <button
                      key={demo.id}
                      onClick={() => setSelectedDemo(demo)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        selectedDemo?.id === demo.id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <h3 className="font-medium text-gray-900">{demo.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {demo.steps.length} steps
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Embed Code Generator */}
            <div className="lg:col-span-3">
              {selectedDemo && <EmbedCodeGenerator demo={selectedDemo} />}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
