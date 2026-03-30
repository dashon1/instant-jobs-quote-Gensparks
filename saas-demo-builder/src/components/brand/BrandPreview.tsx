
'use client'

interface Demo {
  id: string
  title: string
}

interface Brand {
  primaryColor?: string
  secondaryColor?: string
  accentColor?: string
  textColor?: string
  backgroundColor?: string
  fontFamily?: string
  fontSize?: string
  logoUrl?: string
  logoWidth?: number
  logoHeight?: number
  tooltipBorderRadius?: number
  tooltipShadow?: boolean
}

interface BrandPreviewProps {
  demo: Demo
  brand: Partial<Brand>
}

export default function BrandPreview({ demo, brand }: BrandPreviewProps) {
  const getBrandStyles = () => ({
    '--primary-color': brand.primaryColor || '#3B82F6',
    '--accent-color': brand.accentColor || '#10B981',
    '--text-color': brand.textColor || '#374151',
    '--bg-color': brand.backgroundColor || '#FFFFFF',
    '--font-family': brand.fontFamily || 'Inter',
    '--font-size': brand.fontSize || '14px',
    '--border-radius': `${brand.tooltipBorderRadius || 8}px`
  } as React.CSSProperties)

  return (
    <div className="sticky top-8">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Live Preview</h2>
        
        {/* Preview Container */}
        <div 
          className="bg-gray-100 p-4 rounded-lg relative min-h-[300px]"
          style={getBrandStyles()}
        >
          
          {/* Sample Background Content */}
          <div className="bg-white rounded-lg p-4 mb-4 opacity-60">
            <h3 className="font-semibold text-gray-900 mb-2">Sample Dashboard</h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-gray-200 h-8 rounded"></div>
              <div className="bg-gray-200 h-8 rounded"></div>
            </div>
          </div>

          {/* Sample Tooltip */}
          <div 
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 p-4 max-w-xs z-10 border"
            style={{
              backgroundColor: brand.backgroundColor || '#FFFFFF',
              color: brand.textColor || '#374151',
              fontFamily: brand.fontFamily || 'Inter',
              fontSize: brand.fontSize || '14px',
              borderRadius: brand.tooltipBorderRadius || 8,
              boxShadow: brand.tooltipShadow !== false ? '0 10px 15px -3px rgba(0, 0, 0, 0.1)' : 'none',
              borderColor: brand.primaryColor || '#3B82F6'
            }}
          >
            {/* Logo */}
            {brand.logoUrl && (
              <div className="mb-3">
                <img
                  src={brand.logoUrl}
                  alt="Logo"
                  style={{
                    width: `${brand.logoWidth || 120}px`,
                    height: `${brand.logoHeight || 40}px`,
                    maxWidth: '100%'
                  }}
                  className="object-contain"
                />
              </div>
            )}
            
            {/* Sample Content */}
            <div className="mb-3">
              <h4 className="font-semibold mb-2">Welcome to the demo!</h4>
              <p className="text-sm opacity-80">
                This is how your demo tooltip will appear with your custom branding.
              </p>
            </div>
            
            {/* Sample Buttons */}
            <div className="flex space-x-2">
              <button 
                className="px-3 py-1 rounded text-white text-sm font-medium"
                style={{ backgroundColor: brand.primaryColor || '#3B82F6' }}
              >
                Next
              </button>
              <button 
                className="px-3 py-1 rounded text-sm font-medium border"
                style={{ 
                  color: brand.textColor || '#374151',
                  borderColor: brand.primaryColor || '#3B82F6'
                }}
              >
                Skip
              </button>
            </div>
            
            {/* Tooltip Arrow */}
            <div 
              className="absolute w-3 h-3 transform rotate-45 -bottom-1.5 left-1/2 -translate-x-1/2 border-l border-b"
              style={{ 
                backgroundColor: brand.backgroundColor || '#FFFFFF',
                borderColor: brand.primaryColor || '#3B82F6'
              }}
            />
          </div>
        </div>

        {/* Brand Summary */}
        <div className="mt-4 text-sm text-gray-600">
          <h3 className="font-medium text-gray-900 mb-2">Brand Summary</h3>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span>Primary:</span>
              <div className="flex items-center space-x-2">
                <div 
                  className="w-4 h-4 rounded border"
                  style={{ backgroundColor: brand.primaryColor || '#3B82F6' }}
                />
                <span className="font-mono text-xs">{brand.primaryColor || '#3B82F6'}</span>
              </div>
            </div>
            <div className="flex justify-between">
              <span>Font:</span>
              <span>{brand.fontFamily || 'Inter'}</span>
            </div>
            <div className="flex justify-between">
              <span>Size:</span>
              <span>{brand.fontSize || '14px'}</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex space-x-2">
            <a
              href={`/embed/${demo.id}?theme=light`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center bg-blue-600 text-white py-2 px-3 rounded text-sm hover:bg-blue-700"
            >
              Test Demo
            </a>
            <a
              href={`/embed`}
              className="flex-1 text-center bg-gray-200 text-gray-700 py-2 px-3 rounded text-sm hover:bg-gray-300"
            >
              Get Embed Code
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
