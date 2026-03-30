
'use client'

import { useState, useEffect } from 'react'

interface Step {
  id: string
  order: number
  title: string
  content: string
  selector: string
  position: 'TOP' | 'BOTTOM' | 'LEFT' | 'RIGHT' | 'CENTER'
  isInteractive: boolean
  actionType?: 'CLICK' | 'HOVER' | 'FORM_FILL' | 'NAVIGATE' | 'WAIT'
  actionValue?: string
  autoAdvance: boolean
  advanceDelay?: number
}

interface StepFormProps {
  step: Step
  onStepUpdate: (step: Step) => void
}

export default function StepForm({ step, onStepUpdate }: StepFormProps) {
  const [formData, setFormData] = useState<Step>(step)
  const [hasChanges, setHasChanges] = useState(false)

  useEffect(() => {
    setFormData(step)
    setHasChanges(false)
  }, [step])

  const handleChange = (field: keyof Step, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    setHasChanges(true)
  }

  const handleSave = () => {
    onStepUpdate(formData)
    setHasChanges(false)
  }

  const handleReset = () => {
    setFormData(step)
    setHasChanges(false)
  }

  return (
    <div className="p-6 h-full overflow-y-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Edit Step</h2>
        {hasChanges && (
          <div className="flex space-x-2">
            <button
              onClick={handleReset}
              className="text-gray-600 hover:text-gray-800 text-sm"
            >
              Reset
            </button>
            <button
              onClick={handleSave}
              className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        )}
      </div>

      <div className="space-y-6">
        {/* Basic Information */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Step Title
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter step title..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Content
          </label>
          <textarea
            value={formData.content}
            onChange={(e) => handleChange('content', e.target.value)}
            rows={4}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter step content..."
          />
          <p className="text-xs text-gray-500 mt-1">
            HTML tags are supported for formatting
          </p>
        </div>

        {/* Target Element */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Target Element
          </label>
          <input
            type="text"
            value={formData.selector}
            onChange={(e) => handleChange('selector', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="#element-id or .class-name"
          />
          <p className="text-xs text-gray-500 mt-1">
            Click elements on the canvas to auto-fill this field
          </p>
        </div>

        {/* Position */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tooltip Position
          </label>
          <select
            value={formData.position}
            onChange={(e) => handleChange('position', e.target.value as Step['position'])}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="TOP">Top</option>
            <option value="BOTTOM">Bottom</option>
            <option value="LEFT">Left</option>
            <option value="RIGHT">Right</option>
            <option value="CENTER">Center</option>
          </select>
        </div>

        {/* Step Order */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Step Order
          </label>
          <input
            type="number"
            value={formData.order}
            onChange={(e) => handleChange('order', parseInt(e.target.value) || 1)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            min="1"
          />
        </div>

        {/* Interactive Options */}
        <div className="border-t pt-6">
          <h3 className="text-sm font-medium text-gray-900 mb-4">Interaction Settings</h3>
          
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={formData.isInteractive}
                onChange={(e) => handleChange('isInteractive', e.target.checked)}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label className="ml-2 text-sm text-gray-700">
                Make this step interactive
              </label>
            </div>

            {formData.isInteractive && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Action Type
                  </label>
                  <select
                    value={formData.actionType || ''}
                    onChange={(e) => handleChange('actionType', e.target.value as Step['actionType'])}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select action type</option>
                    <option value="CLICK">Click</option>
                    <option value="HOVER">Hover</option>
                    <option value="FORM_FILL">Form Fill</option>
                    <option value="NAVIGATE">Navigate</option>
                    <option value="WAIT">Wait</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Action Value
                  </label>
                  <input
                    type="text"
                    value={formData.actionValue || ''}
                    onChange={(e) => handleChange('actionValue', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Action-specific value..."
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Auto-advance Options */}
        <div className="border-t pt-6">
          <h3 className="text-sm font-medium text-gray-900 mb-4">Auto-advance Settings</h3>
          
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={formData.autoAdvance}
                onChange={(e) => handleChange('autoAdvance', e.target.checked)}
                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label className="ml-2 text-sm text-gray-700">
                Auto-advance to next step
              </label>
            </div>

            {formData.autoAdvance && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Delay (milliseconds)
                </label>
                <input
                  type="number"
                  value={formData.advanceDelay || 2000}
                  onChange={(e) => handleChange('advanceDelay', parseInt(e.target.value) || 2000)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="500"
                  step="500"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Save Button */}
      {hasChanges && (
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 -mx-6 -mb-6 mt-8">
          <div className="flex space-x-3">
            <button
              onClick={handleSave}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 font-medium"
            >
              Save Changes
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
