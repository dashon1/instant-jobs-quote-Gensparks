'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Header from '@/app/components/header';
import ColorPicker from '@/app/components/color-picker';
import { PlusCircle, Trash2, GripVertical, Save, Loader2, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface StepData {
  title: string;
  content: string;
  targetX: number;
  targetY: number;
  targetW: number;
  targetH: number;
}

export default function NewDemoPage() {
  const router = useRouter();
  const { data: session } = useSession() || {};
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#6366F1');
  const [steps, setSteps] = useState<StepData[]>([
    { title: '', content: '', targetX: 50, targetY: 80, targetW: 200, targetH: 80 },
  ]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const addStep = () => {
    setSteps((prev) => [...(prev ?? []), { title: '', content: '', targetX: 50, targetY: 80 + (prev?.length ?? 0) * 60, targetW: 200, targetH: 80 }]);
  };

  const removeStep = (index: number) => {
    setSteps((prev) => (prev ?? []).filter((_: any, i: number) => i !== index));
  };

  const updateStep = (index: number, field: keyof StepData, value: any) => {
    setSteps((prev) => {
      const updated = [...(prev ?? [])];
      if (updated[index]) {
        updated[index] = { ...(updated[index] ?? {}), [field]: value } as StepData;
      }
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault?.();
    if (!title?.trim()) { setError('Title is required'); return; }
    setError('');
    setSaving(true);
    try {
      const res = await fetch('/api/demos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, primaryColor, steps }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data?.error || 'Failed to create demo'); return; }
      router.replace(`/demos/${data?.id}`);
    } catch (err: any) {
      setError('Something went wrong');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Header />
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <Link href="/dashboard" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-2">
            <ArrowLeft size={16} /> Back to Dashboard
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <PlusCircle size={24} className="text-indigo-500" /> Create New Demo
          </h1>
          <p className="text-gray-500 mt-1">Build an interactive product walkthrough</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Demo Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e?.target?.value ?? '')}
                placeholder="e.g., Product Dashboard Tour"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e?.target?.value ?? '')}
                placeholder="Describe what this demo showcases..."
                rows={3}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none resize-none"
              />
            </div>
            <ColorPicker value={primaryColor} onChange={setPrimaryColor} />
          </div>

          {/* Steps */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="font-semibold text-gray-800 mb-4">Demo Steps</h2>
            <div className="space-y-4">
              {(steps ?? []).map((step: StepData, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="border border-gray-100 rounded-xl p-4 bg-gray-50"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <GripVertical size={16} className="text-gray-300" />
                      <span className="text-sm font-medium text-gray-600">Step {index + 1}</span>
                    </div>
                    {(steps?.length ?? 0) > 1 && (
                      <button type="button" onClick={() => removeStep(index)} className="p-1 text-gray-400 hover:text-red-500 rounded">
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Step Title</label>
                      <input
                        type="text"
                        value={step?.title ?? ''}
                        onChange={(e) => updateStep(index, 'title', e?.target?.value ?? '')}
                        placeholder="e.g., Dashboard Overview"
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 mb-1">Content / Description</label>
                      <input
                        type="text"
                        value={step?.content ?? ''}
                        onChange={(e) => updateStep(index, 'content', e?.target?.value ?? '')}
                        placeholder="Explain this feature..."
                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-4 gap-3 mt-3">
                    {(['targetX', 'targetY', 'targetW', 'targetH'] as const).map((field: string) => (
                      <div key={field}>
                        <label className="block text-xs text-gray-400 mb-1">{field === 'targetX' ? 'X Pos' : field === 'targetY' ? 'Y Pos' : field === 'targetW' ? 'Width' : 'Height'}</label>
                        <input
                          type="number"
                          value={(step as any)?.[field] ?? 0}
                          onChange={(e) => updateStep(index, field as keyof StepData, parseInt(e?.target?.value ?? '0') || 0)}
                          className="w-full px-2 py-1.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
            <button
              type="button"
              onClick={addStep}
              className="mt-4 flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-colors text-sm"
            >
              <PlusCircle size={16} /> Add Step
            </button>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-6 py-3 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition-colors font-medium shadow-md disabled:opacity-50"
          >
            {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            {saving ? 'Creating...' : 'Create Demo'}
          </button>
        </form>
      </main>
    </>
  );
}
