
'use client'

import { useState, useEffect } from 'react'
import ColorPicker from './ColorPicker'
import FontSelector from './FontSelector'
import LogoUploader from './LogoUploader'
import BrandPreview from './BrandPreview'

interface Demo {
  id: string
  title: string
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

interface BrandSettingsProps {
  demo: Demo
  brand: Brand | null
  onBrandUpdate: (brand: Partial<Brand>) => void
}

export default function BrandSettings({ demo, brand, onBrandUpdate }: BrandSettingsProps) {
  const [formData, setFormData] = useState<Partial<Brand>>({
    primaryColor: '#3B82F6',
    secondaryColor: '#1F2937',
    accentColor: '#10B981',
    textColor: '#374151',
    backgroundColor: '#FFFFFF',
    fontFamily: 'Inter',
    fontSize: '14px',
    logoWidth: 120,
    logoHeight: 40,
    tooltipBorderRadius: 8,
    tooltipShadow: true,
    ...brand
  })

  const [hasChanges, setHasChanges] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (brand) {
      setFormData({ ...brand })
    }
  }, [brand])

  const handleChange = (field: keyof Brand, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    setHasChanges(true)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await onBrandUpdate(formData)
      setHasChanges(false)
    } catch (error) {
      console.error('Error saving brand settings:', error)
    } finally {
      setSaving(false)
    }
  }

  const handleReset = () => {
    setFormData({
      primaryColor: '#3B82F6',
      secondaryColor: '#1F2937',
      accentColor: '#10B981',
      textColor: '#374151',
      backgroundColor: '#FFFFFF',
      fontFamily: 'Inter',
      fontSize: '14px',
      logoWidth: 120,
      logoHeight: 40,
      tooltipBorderRadius: 8,
      tooltipShadow: true
    })
    setHasChanges(true)
  }

  const colorPresets = [
    { name: 'Default Blue', colors: { primaryColor: '#3B82F6', accentColor: '#10B981' } },
    { name: 'Professional Navy', colors: { primaryColor: '#1E3A8A', accentColor: '#059669' } },
    { name: 'Modern Purple', colors: { primaryColor: '#7C3AED', accentColor: '#EC4899' } },
    { name: 'Warm Orange', colors: { primaryColor: '#EA580C', accentColor: '#FBBF24' } },
    { name: 'Tech Green', colors: { primaryColor: '#059669', accentColor: '#06B6D4' } },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      {/* Settings Panel */}
      <div className="lg:col-span-2 space-y-8">
        
        {/* Colors Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Colors</h2>
          
          {/* Color Presets */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Presets</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {colorPresets.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => {
                    Object.entries(preset.colors).forEach(([key, value]) => {
                      handleChange(key as keyof Brand, value)
                    })
                  }}
                  className="p-3 border rounded-lg hover:border-gray-300 transition-colors"
                >
                  <div className="flex space-x-1 mb-2">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: preset.colors.primaryColor }}
                    />
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: preset.colors.accentColor }}
                    />
                  </div>
                  <span className="text-xs text-gray-600">{preset.name}</span>
                </button>
              ))}
            </div>
          </div>
          
          {/* Individual Color Pickers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ColorPicker
              label="Primary Color"
              value={formData.primaryColor || '#3B82F6'}
              onChange={(color) => handleChange('primaryColor', color)}
              description="Main brand color for buttons and highlights"
            />
            
            <ColorPicker
              label="Accent Color"
              value={formData.accentColor || '#10B981'}
              onChange={(color) => handleChange('accentColor', color)}
              description="Secondary color for accents and icons"
            />
            
            <ColorPicker
              label="Text Color"
              value={formData.textColor || '#374151'}
              onChange={(color) => handleChange('textColor', color)}
              description="Primary text color"
            />
            
            <ColorPicker
              label="Background Color"
              value={formData.backgroundColor || '#FFFFFF'}
              onChange={(color) => handleChange('backgroundColor', color)}
              description="Background color for tooltips"
            />
          </div>
        </div>

        {/* Typography Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Typography</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FontSelector
              value={formData.fontFamily || 'Inter'}
              onChange={(font) => handleChange('fontFamily', font)}
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Font Size
              </label>
              <select
                value={formData.fontSize || '14px'}
                onChange={(e) => handleChange('fontSize', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="12px">Small (12px)</option>
                <option value="14px">Medium (14px)</option>
                <option value="16px">Large (16px)</option>
                <option value="18px">Extra Large (18px)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Logo Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Logo</h2>
          
          <LogoUploader
            logoUrl={formData.logoUrl}
            logoWidth={formData.logoWidth || 120}
            logoHeight={formData.logoHeight || 40}
            onLogoChange={(url) => handleChange('logoUrl', url)}
            onSizeChange={(width, height) => {
              handleChange('logoWidth', width)
              handleChange('logoHeight', height)
            }}
          />
        </div>

        {/* Layout & Style */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Layout & Style</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tooltip Border Radius
              </label>
              <div className="flex items-center space-x-4">
                <input
                  type="range"
                  min="0"
                  max="20"
                  value={formData.tooltipBorderRadius || 8}
                  onChange={(e) => handleChange('tooltipBorderRadius', parseInt(e.target.value))}
                  className="flex-1"
                />
                <span className="text-sm text-gray-600 w-12">
                  {formData.tooltipBorderRadius || 8}px
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="tooltipShadow"
                checked={formData.tooltipShadow !== false}
                onChange={(e) => handleChange('tooltipShadow', e.target.checked)}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="tooltipShadow" className="text-sm font-medium text-gray-700">
                Add shadow to tooltips
              </label>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center">
          <button
            onClick={handleReset}
            className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
          >
            Reset to Defaults
          </button>
          
          <div className="flex space-x-4">
            {hasChanges && (
              <span className="text-sm text-gray-500 flex items-center">
                Unsaved changes
              </span>
            )}
            
            <button
              onClick={handleSave}
              disabled={!hasChanges || saving}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>

      {/* Live Preview */}
      <div className="lg:col-span-1">
        <BrandPreview demo={demo} brand={formData} />
      </div>
    </div>
  )
}
