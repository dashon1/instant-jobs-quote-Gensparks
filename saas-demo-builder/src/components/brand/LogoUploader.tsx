
'use client'

import { useState } from 'react'

interface LogoUploaderProps {
  logoUrl?: string
  logoWidth: number
  logoHeight: number
  onLogoChange: (url: string | undefined) => void
  onSizeChange: (width: number, height: number) => void
}

export default function LogoUploader({ 
  logoUrl, 
  logoWidth, 
  logoHeight, 
  onLogoChange, 
  onSizeChange 
}: LogoUploaderProps) {
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file: File) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        if (e.target?.result) {
          onLogoChange(e.target.result as string)
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUrlInput = (url: string) => {
    if (url.trim()) {
      onLogoChange(url)
    } else {
      onLogoChange(undefined)
    }
  }

  const removeLogo = () => {
    onLogoChange(undefined)
  }

  return (
    <div className="space-y-4">
      {/* Logo Preview */}
      {logoUrl && (
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-sm font-medium text-gray-700">Logo Preview</h4>
            <button
              onClick={removeLogo}
              className="text-red-600 hover:text-red-700 text-sm"
            >
              Remove
            </button>
          </div>
          <div className="flex items-center justify-center p-4 bg-white rounded border">
            <img
              src={logoUrl}
              alt="Logo preview"
              style={{ width: `${logoWidth}px`, height: `${logoHeight}px` }}
              className="object-contain"
            />
          </div>
        </div>
      )}

      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-6 transition-colors ${
          dragActive
            ? 'border-blue-400 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <div className="text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          
          <div className="mt-4">
            <p className="text-sm text-gray-600">
              <span className="font-medium text-blue-600 hover:text-blue-500">Click to upload</span>
              {' '}or drag and drop
            </p>
            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 2MB</p>
          </div>
        </div>
      </div>

      {/* URL Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Or enter logo URL
        </label>
        <input
          type="url"
          value={logoUrl || ''}
          onChange={(e) => handleUrlInput(e.target.value)}
          placeholder="https://i.pinimg.com/736x/19/63/c8/1963c80b8983da5f3be640ca7473b098.jpg"
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Size Controls */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Width (px)
          </label>
          <input
            type="number"
            value={logoWidth}
            onChange={(e) => onSizeChange(parseInt(e.target.value) || 120, logoHeight)}
            min="20"
            max="300"
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Height (px)
          </label>
          <input
            type="number"
            value={logoHeight}
            onChange={(e) => onSizeChange(logoWidth, parseInt(e.target.value) || 40)}
            min="20"
            max="150"
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Logo Guidelines */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">Logo Guidelines</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Use PNG format with transparent background for best results</li>
          <li>• Recommended size: 120×40px (will be scaled automatically)</li>
          <li>• Keep file size under 2MB for faster loading</li>
          <li>• Ensure good contrast with your chosen colors</li>
        </ul>
      </div>
    </div>
  )
}
