
'use client'

interface FontSelectorProps {
  value: string
  onChange: (font: string) => void
}

export default function FontSelector({ value, onChange }: FontSelectorProps) {
  const fonts = [
    { name: 'Inter', display: 'Inter', description: 'Clean and modern' },
    { name: 'Roboto', display: 'Roboto', description: 'Google\'s signature font' },
    { name: 'Open Sans', display: 'Open Sans', description: 'Friendly and readable' },
    { name: 'Lato', display: 'Lato', description: 'Professional and warm' },
    { name: 'Source Sans Pro', display: 'Source Sans Pro', description: 'Adobe\'s clean font' },
    { name: 'Montserrat', display: 'Montserrat', description: 'Geometric and bold' },
    { name: 'Poppins', display: 'Poppins', description: 'Rounded and friendly' },
    { name: 'Nunito', display: 'Nunito', description: 'Soft and approachable' },
    { name: 'system-ui', display: 'System Default', description: 'Uses system font' }
  ]

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Font Family
      </label>
      
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        style={{ fontFamily: value }}
      >
        {fonts.map((font) => (
          <option key={font.name} value={font.name} style={{ fontFamily: font.name }}>
            {font.display}
          </option>
        ))}
      </select>
      
      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600 mb-2">Preview:</p>
        <div style={{ fontFamily: value }}>
          <p className="text-lg font-semibold">Welcome to our demo</p>
          <p className="text-sm text-gray-600">This is how your demo text will appear with the selected font.</p>
        </div>
      </div>
    </div>
  )
}
