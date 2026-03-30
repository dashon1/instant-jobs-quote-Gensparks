'use client';

import { useState } from 'react';
import { Copy, Check, Code } from 'lucide-react';

export default function EmbedCodeGenerator({ demoId }: { demoId: string }) {
  const [copied, setCopied] = useState(false);
  const [width, setWidth] = useState('100%');
  const [height, setHeight] = useState('600');

  const baseUrl = typeof window !== 'undefined' ? window?.location?.origin ?? '' : '';
  const embedUrl = `${baseUrl}/demos/${demoId}/view`;
  const embedCode = `<iframe src="${embedUrl}" width="${width}" height="${height}px" frameborder="0" style="border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);" allow="fullscreen"></iframe>`;

  const handleCopy = async () => {
    try {
      await navigator?.clipboard?.writeText?.(embedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err: any) {
      console.error('Copy failed:', err);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Code size={20} className="text-indigo-500" />
        <h3 className="font-semibold text-gray-800">Embed Code</h3>
      </div>

      <div className="flex gap-4">
        <div>
          <label className="block text-xs text-gray-500 mb-1">Width</label>
          <input
            type="text"
            value={width}
            onChange={(e) => setWidth(e?.target?.value ?? '')}
            className="w-24 px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
          />
        </div>
        <div>
          <label className="block text-xs text-gray-500 mb-1">Height (px)</label>
          <input
            type="text"
            value={height}
            onChange={(e) => setHeight(e?.target?.value ?? '')}
            className="w-24 px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
          />
        </div>
      </div>

      <div className="relative">
        <pre className="bg-gray-900 text-green-400 p-4 rounded-xl text-sm overflow-x-auto">
          <code>{embedCode}</code>
        </pre>
        <button
          onClick={handleCopy}
          className="absolute top-3 right-3 p-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      </div>

      <div className="mt-4">
        <p className="text-xs text-gray-500 mb-2">Preview:</p>
        <div className="border border-gray-200 rounded-xl overflow-hidden bg-white" style={{ height: `${Math.min(parseInt(height) || 400, 500)}px` }}>
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            style={{ border: 'none' }}
            title="Demo Preview"
          />
        </div>
      </div>
    </div>
  );
}
