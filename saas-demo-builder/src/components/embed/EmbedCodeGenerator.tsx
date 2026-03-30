
'use client'

import { useState } from 'react'
import EmbedPreview from './EmbedPreview'

interface Demo {
  id: string
  title: string
  description?: string
  steps: any[]
}

interface EmbedCodeGeneratorProps {
  demo: Demo
}

export default function EmbedCodeGenerator({ demo }: EmbedCodeGeneratorProps) {
  const [embedConfig, setEmbedConfig] = useState({
    width: '800',
    height: '600',
    theme: 'light',
    autoStart: false,
    showTitle: true,
    borderRadius: '8',
    shadow: true
  })

  const [activeTab, setActiveTab] = useState('iframe')
  const [copied, setCopied] = useState(false)

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'

  const generateIframeCode = () => {
    const params = new URLSearchParams({
      theme: embedConfig.theme,
      autoStart: embedConfig.autoStart.toString()
    })

    return `<iframe
  src="${baseUrl}/embed/${demo.id}?${params.toString()}"
  width="${embedConfig.width}"
  height="${embedConfig.height}"
  frameBorder="0"
  style="border: none; border-radius: ${embedConfig.borderRadius}px; ${embedConfig.shadow ? 'box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);' : ''}"
  title="${demo.title}"
></iframe>`
  }

  const generateJavaScriptCode = () => {
    const params = new URLSearchParams({
      width: embedConfig.width,
      height: embedConfig.height,
      theme: embedConfig.theme
    })

    return `<script src="${baseUrl}/api/embed/script/${demo.id}?${params.toString()}"></script>`
  }

  const generateWordPressShortcode = () => {
    return `[saas-demo id="${demo.id}" width="${embedConfig.width}" height="${embedConfig.height}" theme="${embedConfig.theme}"]`
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const getEmbedCode = () => {
    switch (activeTab) {
      case 'iframe':
        return generateIframeCode()
      case 'javascript':
        return generateJavaScriptCode()
      case 'wordpress':
        return generateWordPressShortcode()
      default:
        return generateIframeCode()
    }
  }

  return (
    <div className="space-y-6">
      
      {/* Configuration */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Embed Configuration</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* Dimensions */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Width</label>
            <input
              type="text"
              value={embedConfig.width}
              onChange={(e) => setEmbedConfig(prev => ({ ...prev, width: e.target.value }))}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="800px or 100%"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
            <input
              type="text"
              value={embedConfig.height}
              onChange={(e) => setEmbedConfig(prev => ({ ...prev, height: e.target.value }))}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="600px"
            />
          </div>
          
          {/* Theme */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
            <select
              value={embedConfig.theme}
              onChange={(e) => setEmbedConfig(prev => ({ ...prev, theme: e.target.value }))}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
          
          {/* Border Radius */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Border Radius</label>
            <input
              type="number"
              value={embedConfig.borderRadius}
              onChange={(e) => setEmbedConfig(prev => ({ ...prev, borderRadius: e.target.value }))}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="0"
              max="20"
            />
          </div>
          
          {/* Auto Start */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="autoStart"
              checked={embedConfig.autoStart}
              onChange={(e) => setEmbedConfig(prev => ({ ...prev, autoStart: e.target.checked }))}
              className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="autoStart" className="text-sm font-medium text-gray-700">
              Auto-start demo
            </label>
          </div>
          
          {/* Shadow */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="shadow"
              checked={embedConfig.shadow}
              onChange={(e) => setEmbedConfig(prev => ({ ...prev, shadow: e.target.checked }))}
              className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="shadow" className="text-sm font-medium text-gray-700">
              Add shadow
            </label>
          </div>
        </div>
      </div>

      {/* Code Generation */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'iframe', label: 'HTML (iframe)' },
              { id: 'javascript', label: 'JavaScript' },
              { id: 'wordpress', label: 'WordPress' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {activeTab === 'iframe' ? 'HTML Embed Code' :
               activeTab === 'javascript' ? 'JavaScript Widget' :
               'WordPress Shortcode'}
            </h3>
            <button
              onClick={() => copyToClipboard(getEmbedCode())}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium text-sm"
            >
              {copied ? '✓ Copied!' : 'Copy Code'}
            </button>
          </div>
          
          <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
            <pre className="text-green-400 text-sm font-mono whitespace-pre-wrap">
              <code>{getEmbedCode()}</code>
            </pre>
          </div>
          
          <div className="mt-4 text-sm text-gray-600">
            {activeTab === 'iframe' && (
              <p>Copy this HTML code and paste it into your website where you want the demo to appear.</p>
            )}
            {activeTab === 'javascript' && (
              <p>This JavaScript widget will automatically create an iframe and handle responsive behavior.</p>
            )}
            {activeTab === 'wordpress' && (
              <p>Use this shortcode in your WordPress posts or pages (requires SaaS Demo Builder plugin).</p>
            )}
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Live Preview</h2>
        <EmbedPreview demo={demo} config={embedConfig} />
      </div>

      {/* Usage Instructions */}
      <div className="bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-4">How to Use</h3>
        <div className="space-y-3 text-blue-800">
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
            <p>Configure your embed settings using the options above</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
            <p>Select your preferred embed method (HTML, JavaScript, or WordPress)</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
            <p>Copy the generated code and paste it into your website</p>
          </div>
          <div className="flex items-start space-x-3">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
            <p>Test the embed using the live preview to ensure it works as expected</p>
          </div>
        </div>
      </div>
    </div>
  )
}
