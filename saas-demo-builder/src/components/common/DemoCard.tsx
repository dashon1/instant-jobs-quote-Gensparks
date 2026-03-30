
'use client'

import Link from 'next/link'
import { useState } from 'react'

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

interface DemoCardProps {
  demo: Demo
  onRefresh: () => void
}

export default function DemoCard({ demo, onRefresh }: DemoCardProps) {
  const [showMenu, setShowMenu] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleTogglePublish = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/demos/${demo.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...demo,
          isPublished: !demo.isPublished
        })
      })

      if (response.ok) {
        onRefresh()
      }
    } catch (error) {
      console.error('Error updating demo:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this demo? This action cannot be undone.')) {
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`/api/demos/${demo.id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        onRefresh()
      }
    } catch (error) {
      console.error('Error deleting demo:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{demo.title}</h3>
            <p className="text-sm text-gray-500">{demo.description || 'No description'}</p>
          </div>
          
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="text-gray-400 hover:text-gray-600 p-1"
              disabled={loading}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
            
            {showMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-10">
                <div className="py-1">
                  <Link
                    href={`/builder/${demo.id}`}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setShowMenu(false)}
                  >
                    Edit Demo
                  </Link>
                  <Link
                    href={`/analytics/${demo.id}`}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setShowMenu(false)}
                  >
                    View Analytics
                  </Link>
                  <button
                    onClick={() => {
                      setShowMenu(false)
                      handleTogglePublish()
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    {demo.isPublished ? 'Unpublish' : 'Publish'}
                  </button>
                  <hr className="my-1" />
                  <button
                    onClick={() => {
                      setShowMenu(false)
                      handleDelete()
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex items-center space-x-2 mb-4">
          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
            demo.isPublished 
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }`}>
            {demo.isPublished ? 'Published' : 'Draft'}
          </span>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-gray-500">Steps</p>
            <p className="text-lg font-semibold text-gray-900">{demo.steps.length}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Views</p>
            <p className="text-lg font-semibold text-gray-900">{demo._count.analytics}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <span className="text-xs text-gray-500">
            Updated {formatDate(demo.updatedAt)}
          </span>
          
          <div className="flex space-x-2">
            <Link
              href={`/builder/${demo.id}`}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              Edit
            </Link>
            {demo.isPublished && (
              <Link
                href={`/embed/${demo.id}`}
                className="text-green-600 hover:text-green-700 text-sm font-medium"
              >
                View
              </Link>
            )}
          </div>
        </div>
      </div>
      
      {loading && (
        <div className="absolute inset-0 bg-white bg-opacity-50 flex items-center justify-center rounded-xl">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
        </div>
      )}
    </div>
  )
}
