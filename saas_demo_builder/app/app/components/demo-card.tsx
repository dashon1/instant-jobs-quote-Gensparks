'use client';

import { Eye, Layers, Palette, Trash2, Edit, Code, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface DemoCardProps {
  demo: {
    id: string;
    title: string;
    description: string | null;
    primaryColor: string;
    isPublished: boolean;
    steps: any[];
    _count?: { analytics: number };
    createdAt: string;
  };
  onDelete?: (id: string) => void;
}

export default function DemoCard({ demo, onDelete }: DemoCardProps) {
  const stepCount = demo?.steps?.length ?? 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group"
    >
      <div className="h-2" style={{ backgroundColor: demo?.primaryColor || '#6366F1' }} />
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 text-lg leading-tight">{demo?.title || 'Untitled'}</h3>
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              demo?.isPublished ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
            }`}
          >
            {demo?.isPublished ? 'Published' : 'Draft'}
          </span>
        </div>
        <p className="text-sm text-gray-500 mb-4 line-clamp-2">{demo?.description || 'No description'}</p>

        <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
          <span className="flex items-center gap-1"><Layers size={14} />{stepCount} step{stepCount !== 1 ? 's' : ''}</span>
          <span className="flex items-center gap-1"><Palette size={14} /><span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: demo?.primaryColor || '#6366F1' }} /></span>
          <span className="flex items-center gap-1"><Eye size={14} />{demo?._count?.analytics ?? 0} events</span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/demos/${demo?.id}`}
            className="flex items-center gap-1 px-3 py-1.5 bg-indigo-500 text-white text-sm rounded-lg hover:bg-indigo-600 transition-colors"
          >
            <Edit size={14} /> Edit
          </Link>
          <Link
            href={`/demos/${demo?.id}/preview`}
            className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200 transition-colors"
          >
            <ExternalLink size={14} /> Preview
          </Link>
          <Link
            href={`/demos/${demo?.id}/embed`}
            className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Code size={14} /> Embed
          </Link>
          {onDelete && (
            <button
              onClick={() => onDelete?.(demo?.id)}
              className="ml-auto p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
