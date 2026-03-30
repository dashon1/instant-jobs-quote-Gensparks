
'use client'

import { useState, useEffect } from 'react'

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

export function useBrand(demoId: string) {
  const [brand, setBrand] = useState<Brand | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (demoId) {
      fetchBrand(demoId)
    }
  }, [demoId])

  const fetchBrand = async (id: string) => {
    try {
      setLoading(true)
      const response = await fetch(`/api/brand/${id}`)
      
      if (response.ok) {
        const data = await response.json()
        setBrand(data)
      } else if (response.status === 404) {
        // Brand doesn't exist yet, use defaults
        setBrand(null)
      } else {
        throw new Error('Failed to fetch brand settings')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const updateBrand = async (updates: Partial<Brand>) => {
    try {
      const response = await fetch(`/api/brand/${demoId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      })

      if (response.ok) {
        const updatedBrand = await response.json()
        setBrand(updatedBrand)
        return updatedBrand
      } else {
        throw new Error('Failed to update brand settings')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      throw err
    }
  }

  const resetBrand = async () => {
    const defaultBrand = {
      primaryColor: '#3B82F6',
      secondaryColor: '#1F2937',
      accentColor: '#10B981',
      textColor: '#374151',
      backgroundColor: '#FFFFFF',
      fontFamily: 'Inter',
      fontSize: '14px',
      logoUrl: undefined,
      logoWidth: 120,
      logoHeight: 40,
      tooltipBorderRadius: 8,
      tooltipShadow: true
    }

    return updateBrand(defaultBrand)
  }

  const getBrandCSSVariables = () => {
    if (!brand) {
      return {
        '--primary-color': '#3B82F6',
        '--secondary-color': '#1F2937',
        '--accent-color': '#10B981',
        '--text-color': '#374151',
        '--bg-color': '#FFFFFF',
        '--font-family': 'Inter',
        '--font-size': '14px',
        '--border-radius': '8px'
      }
    }

    return {
      '--primary-color': brand.primaryColor,
      '--secondary-color': brand.secondaryColor,
      '--accent-color': brand.accentColor,
      '--text-color': brand.textColor,
      '--bg-color': brand.backgroundColor,
      '--font-family': brand.fontFamily,
      '--font-size': brand.fontSize,
      '--border-radius': `${brand.tooltipBorderRadius}px`
    }
  }

  return {
    brand,
    loading,
    error,
    updateBrand,
    resetBrand,
    getBrandCSSVariables,
    refetch: () => fetchBrand(demoId)
  }
}
