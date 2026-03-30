
'use client'

import { useEffect, useRef } from 'react'

interface Demo {
  id: string
  title: string
  steps: any[]
}

interface EmbedConfig {
  width: string
  height: string
  theme: string
  autoStart: boolean
  borderRadius: string
  shadow: boolean
}

interface EmbedPreviewProps {
  demo: Demo
  config: EmbedConfig
}

export default function EmbedPreview({ demo, config }: EmbedPreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'

  const getIframeSrc = () => {
    const params = new URLSearchParams({
      theme: config.theme,
      autoStart: config.autoStart.toString()
    })
    return `${baseUrl}/embed/${demo.id}?${params.toString()}`
  }

  const getIframeStyle = () => {
    return {
      width: config.width.includes('%') ? config.width : `${config.width}px`,
      height: config.height.includes('%') ? config.height : `${config.height}px`,
      border: 'none',
      borderRadius: `${config.borderRadius}px`,
      boxShadow: config.shadow ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none'
    }
  }

  return (
    <div className="space-y-4">
      {/* Preview Container */}
      <div className="bg-gray-100 p-8 rounded-lg border-2 border-dashed border-gray-300">
        <div className="flex justify-center">
          <iframe
            ref={iframeRef}
            src={getIframeSrc()}
            style={getIframeStyle()}
            title={`Preview: ${demo.title}`}
            frameBorder="0"
          />
        </div>
      </div>

      {/* Preview Info */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-2">Preview Details</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Dimensions:</span>
            <p className="font-medium">{config.width} × {config.height}</p>
          </div>
          <div>
            <span className="text-gray-600">Theme:</span>
            <p className="font-medium capitalize">{config.theme}</p>
          </div>
          <div>
            <span className="text-gray-600">Auto-start:</span>
            <p className="font-medium">{config.autoStart ? 'Yes' : 'No'}</p>
          </div>
          <div>
            <span className="text-gray-600">Steps:</span>
            <p className="font-medium">{demo.steps.length}</p>
          </div>
        </div>
      </div>

      {/* Responsive Preview */}
      <div className="space-y-4">
        <h4 className="font-medium text-gray-900">Responsive Preview</h4>
        <div className="flex space-x-4">
          
          {/* Desktop */}
          <div className="flex-1">
            <h5 className="text-sm font-medium text-gray-700 mb-2">Desktop</h5>
            <div className="bg-gray-100 p-4 rounded-lg">
              <div className="bg-white rounded border" style={{ height: '120px', width: '100%' }}>
                <iframe
                  src={getIframeSrc()}
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    borderRadius: '4px',
                    transform: 'scale(0.25)',
                    transformOrigin: 'top left'
                  }}
                  title="Desktop preview"
                />
              </div>
            </div>
          </div>

          {/* Tablet */}
          <div className="flex-1">
            <h5 className="text-sm font-medium text-gray-700 mb-2">Tablet</h5>
            <div className="bg-gray-100 p-4 rounded-lg flex justify-center">
              <div className="bg-white rounded border" style={{ height: '120px', width: '80px' }}>
                <iframe
                  src={getIframeSrc()}
                  style={{
                    width: '320px',
                    height: '240px',
                    border: 'none',
                    borderRadius: '4px',
                    transform: 'scale(0.25)',
                    transformOrigin: 'top left'
                  }}
                  title="Tablet preview"
                />
              </div>
            </div>
          </div>

          {/* Mobile */}
          <div className="flex-1">
            <h5 className="text-sm font-medium text-gray-700 mb-2">Mobile</h5>
            <div className="bg-gray-100 p-4 rounded-lg flex justify-center">
              <div className="bg-white rounded border" style={{ height: '120px', width: '60px' }}>
                <iframe
                  src={getIframeSrc()}
                  style={{
                    width: '240px',
                    height: '180px',
                    border: 'none',
                    borderRadius: '4px',
                    transform: 'scale(0.25)',
                    transformOrigin: 'top left'
                  }}
                  title="Mobile preview"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testing Tools */}
      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
        <h4 className="font-medium text-yellow-800 mb-2">Testing Checklist</h4>
        <div className="space-y-2 text-sm text-yellow-700">
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            Demo loads correctly in the preview
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            All steps are visible and functional
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            Theme and styling look correct
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            Responsive behavior works on different screen sizes
          </label>
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            Auto-start functionality works as expected
          </label>
        </div>
      </div>
    </div>
  )
}
