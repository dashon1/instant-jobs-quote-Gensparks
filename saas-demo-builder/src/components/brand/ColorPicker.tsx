
'use client'

import { useState } from 'react'

interface ColorPickerProps {
  label: string
  value: string
  onChange: (color: string) => void
  description?: string
}

export default function ColorPicker({ label, value, onChange, description }: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false)

  const presetColors = [
    '#3B82F6', '#1E40AF', '#1E3A8A', '#312E81',
    '#10B981', '#059669', '#047857', '#064E3B',
    '#F59E0B', '#D97706', '#B45309', '#92400E',
    '#EF4444', '#DC2626', '#B91C1C', '#991B1B',
    '#8B5CF6', '#7C3AED', '#6D28D9', '#5B21B6',
    '#EC4899', '#DB2777', '#BE185D', '#9D174D',
    '#6B7280', '#4B5563', '#374151', '#1F2937'
  ]

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center space-x-3 p-3 border border-gray-300 rounded-lg hover:border-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <div
            className="w-8 h-8 rounded-lg border border-gray-300"
            style={{ backgroundColor: value }}
          />
          <span className="flex-1 text-left font-mono text-sm">{value}</span>
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute z-20 mt-2 w-full bg-white border border-gray-300 rounded-lg shadow-lg p-4">
              
              {/* Color Input */}
              <div className="mb-4">
                <input
                  type="color"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  className="w-full h-10 rounded border border-gray-300"
                />
                <input
                  type="text"
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  className="w-full mt-2 p-2 border border-gray-300 rounded text-sm font-mono"
                  placeholder="#000000"
                />
              </div>
              
              {/* Preset Colors */}
              <div className="grid grid-cols-7 gap-2">
                {presetColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      onChange(color)
                      setIsOpen(false)
                    }}
                    className="w-8 h-8 rounded border border-gray-300 hover:scale-110 transition-transform"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
      
      {description && (
        <p className="mt-1 text-xs text-gray-500">{description}</p>
      )}
    </div>
  )
}
