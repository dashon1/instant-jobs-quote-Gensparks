
'use client'

import { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import EmbedPlayer from '../../../components/embed/EmbedPlayer'

interface Demo {
  id: string
  title: string
  description?: string
  steps: Step[]
  brand?: Brand
}

interface Step {
  id: string
  order: number
  title: string
  content: string
  selector: string
  position: 'TOP' | 'BOTTOM' | 'LEFT' | 'RIGHT' | 'CENTER'
  autoAdvance: boolean
  advanceDelay?: number
}

interface Brand {
  primaryColor: string
  secondaryColor: string
  accentColor: string
  textColor: string
  backgroundColor: string
  fontFamily: string
  logoUrl?: string
  tooltipBorderRadius: number
  tooltipShadow: boolean
}

export default function EmbedDemo() {
  const params = useParams()
  const searchParams = useSearchParams()
  const [demo, setDemo] = useState<Demo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const theme = searchParams.get('theme') || 'light'
  const autoStart = searchParams.get('autoStart') === 'true'

  useEffect(() => {
    if (params.demoId) {
      fetchDemo(params.demoId as string)
    }
  }, [params.demoId])

  const fetchDemo = async (demoId: string) => {
    try {
      const response = await fetch(`/api/embed/${demoId}`)
      if (response.ok) {
        const data = await response.json()
        setDemo(data)
      } else if (response.status === 404) {
        setError('Demo not found or not published')
      } else {
        setError('Failed to load demo')
      }
    } catch (error) {
      console.error('Error fetching demo:', error)
      setError('Failed to load demo')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading demo...</p>
        </div>
      </div>
    )
  }

  if (error || !demo) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-red-800 mb-2">Demo Unavailable</h2>
            <p className="text-red-700">{error || 'This demo is not available'}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <EmbedPlayer 
        demo={demo} 
        theme={theme}
        autoStart={autoStart}
      />
    </div>
  )
}
