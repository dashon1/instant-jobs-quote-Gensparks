'use client';

import { Palette } from 'lucide-react';

const presetColors = [
  '#6366F1', '#8B5CF6', '#EC4899', '#EF4444', '#F97316',
  '#EAB308', '#22C55E', '#14B8A6', '#06B6D4', '#3B82F6',
];

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
}

export default function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Palette size={16} className="text-gray-500" />
        <label className="text-sm font-medium text-gray-700">Primary Color</label>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        {presetColors.map((color: string) => (
          <button
            key={color}
            onClick={() => onChange?.(color)}
            className={`w-8 h-8 rounded-lg transition-all duration-200 ${
              value === color ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : 'hover:scale-110'
            }`}
            style={{ backgroundColor: color }}
            title={color}
          />
        ))}
        <div className="relative">
          <input
            type="color"
            value={value || '#6366F1'}
            onChange={(e) => onChange?.(e?.target?.value ?? '#6366F1')}
            className="w-8 h-8 rounded-lg cursor-pointer border-0"
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400">Preview:</span>
        <span className="px-3 py-1 rounded-lg text-white text-xs font-medium" style={{ backgroundColor: value || '#6366F1' }}>
          Tooltip Preview
        </span>
      </div>
    </div>
  );
}
