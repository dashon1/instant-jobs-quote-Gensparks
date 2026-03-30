
'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Header from '../../../components/common/Header'
import BrandSettings from '../../../components/brand/BrandSettings'

interface Demo {
  id: string
  title: string
  description?: string
}

interface Brand {
  id: string
  demoId: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  textColor: string
  backgroundColor: string
  fontFamily: string
  fontSize: string
  logoUrl?: string
  logoWidth: number
  logoHeight: number
  tooltipBorderRadius: number
  tooltipShadow: boolean
}

export default function DemoBranding() {
  const params = useParams()
  const [demo, setDemo] = useState<Demo | null>(null)
  const [brand, setBrand] = useState<Brand | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.demoId) {
      fetchDemo(params.demoId as string)
      fetchBrand(params.demoId as string)
    }
  }, [params.demoId])

  const fetchDemo = async (demoId: string) => {
    try {
      const response = await fetch(`/api/demos/${demoId}`)
      if (response.ok) {
        const data = await response.json()
        setDemo(data)
      }
    } catch (error) {
      console.error('Error fetching demo:', error)
    }
  }

  const fetchBrand = async (demoId: string) => {
    try {
      const response = await fetch(`/api/brand/${demoId}`)
      if (response.ok) {
        const data = await response.json()
        setBrand(data)
      }
    } catch (error) {
      console.error('Error fetching brand settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBrandUpdate = async (updatedBrand: Partial<Brand>) => {
    try {
      const response = await fetch(`/api/brand/${params.demoId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedBrand)
      })

      if (response.ok) {
        const data = await response.json()
        setBrand(data)
      }
    } catch (error) {
      console.error('Error updating brand settings:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    )
  }

  if (!demo) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="flex justify-center items-center h-96">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Demo not found</h2>
            <p className="text-gray-600">The demo you're looking for doesn't exist or you don't have access to it.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{demo.title}</h1>
              <p className="text-gray-600 mt-1">Customize the branding and appearance of your demo</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <a
                href={`/builder/${demo.id}`}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 font-medium"
              >
                Back to Builder
              </a>
              
              <a
                href={`/embed/${demo.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"
              >
                Preview Demo
              </a>
            </div>
          </div>
        </div>

        {/* Brand Settings */}
        <BrandSettings 
          demo={demo}
          brand={brand}
          onBrandUpdate={handleBrandUpdate}
        />
      </div>
    </div>
  )
}
