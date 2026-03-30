'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Header from '@/app/components/header';
import ColorPicker from '@/app/components/color-picker';
import DemoViewer from '@/app/components/demo-viewer';
import EmbedCodeGenerator from '@/app/components/embed-code-generator';
import { Save, Loader2, ArrowLeft, Eye, Globe, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface StepData {
  title: string;
  content: string;
  targetX: number;
  targetY: number;
  targetW: number;
  targetH: number;
}

export default function EditDemoPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession() || {};
  const demoId = (params?.id as string) ?? '';
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#6366F1');
  const [isPublished, setIsPublished] = useState(false);
  const [steps, setSteps] = useState<StepData[]>([]);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'edit' | 'preview' | 'embed'>('edit');

  useEffect(() => {
    if (!demoId) return;
    const fetchDemo = async () => {
      try {
        const res = await fetch(`/api/demos/${demoId}`);
        const data = await res.json();
        if (!res.ok) { setError('Demo not found'); return; }
        setTitle(data?.title ?? '');
        setDescription(data?.description ?? '');
        setPrimaryColor(data?.primaryColor ?? '#6366F1');
        setIsPublished(data?.isPublished ?? false);
        setSteps((data?.steps ?? []).map((s: any) => ({
          title: s?.title ?? '',
          content: s?.content ?? '',
          targetX: s?.targetX ?? 50,
          targetY: s?.targetY ?? 50,
          targetW: s?.targetW ?? 200,
          targetH: s?.targetH ?? 100,
        })));
      } catch (err: any) {
        setError('Failed to load demo');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDemo();
  }, [demoId]);

  const handleSave = async () => {
    if (!title?.trim()) { setError('Title is required'); return; }
    setError('');
    setSaving(true);
    try {
      const res = await fetch(`/api/demos/${demoId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, primaryColor, isPublished, steps }),
      });
      if (!res.ok) { const d = await res.json(); setError(d?.error || 'Save failed'); return; }
      setError('');
    } catch (err: any) {
      setError('Something went wrong');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this demo permanently?')) return;
    try {
      await fetch(`/api/demos/${demoId}`, { method: 'DELETE' });
      router.replace('/dashboard');
    } catch (err: any) {
      console.error(err);
    }
  };

  const addStep = () => {
    setSteps((prev) => [...(prev ?? []), { title: '', content: '', targetX: 50, targetY: 80 + (prev?.length ?? 0) * 60, targetW: 200, targetH: 80 }]);
  };

  const removeStep = (index: number) => setSteps((prev) => (prev ?? []).filter((_: any, i: number) => i !== index));

  const updateStep = (index: number, field: keyof StepData, value: any) => {
    setSteps((prev) => {
      const updated = [...(prev ?? [])];
      if (updated[index]) { updated[index] = { ...(updated[index] ?? {}), [field]: value } as StepData; }
      return updated;
    });
  };

  if (loading) {
    return (<><Header /><div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="animate-spin text-indigo-500" size={32} /></div></>);
  }

  const tabs = [
    { key: 'edit', label: 'Edit', icon: Save },
    { key: 'preview', label: 'Preview', icon: Eye },
    { key: 'embed', label: 'Embed', icon: Globe },
  ] as const;

  return (
    <>
      <Header />
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <Link href="/dashboard" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-2">
              <ArrowLeft size={16} /> Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">{title || 'Edit Demo'}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleDelete} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors">
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">{error}</div>}

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-gray-100 rounded-xl p-1 w-fit">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.key ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon size={16} /> {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'edit' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input type="text" value={title} onChange={(e) => setTitle(e?.target?.value ?? '')} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea value={description} onChange={(e) => setDescription(e?.target?.value ?? '')} rows={3} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none resize-none" />
              </div>
              <ColorPicker value={primaryColor} onChange={setPrimaryColor} />
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700">Published</label>
                <button
                  type="button"
                  onClick={() => setIsPublished(!isPublished)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${isPublished ? 'bg-green-500' : 'bg-gray-300'}`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${isPublished ? 'left-6' : 'left-0.5'}`} />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="font-semibold text-gray-800 mb-4">Steps</h2>
              <div className="space-y-3">
                {(steps ?? []).map((step: StepData, i: number) => (
                  <div key={i} className="border border-gray-100 rounded-xl p-4 bg-gray-50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">Step {i + 1}</span>
                      {(steps?.length ?? 0) > 1 && <button onClick={() => removeStep(i)} className="text-gray-400 hover:text-red-500"><Trash2 size={14} /></button>}
                    </div>
                    <div className="grid md:grid-cols-2 gap-3">
                      <input value={step?.title ?? ''} onChange={(e) => updateStep(i, 'title', e?.target?.value ?? '')} placeholder="Step title" className="px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-200" />
                      <input value={step?.content ?? ''} onChange={(e) => updateStep(i, 'content', e?.target?.value ?? '')} placeholder="Content" className="px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-200" />
                    </div>
                    <div className="grid grid-cols-4 gap-2 mt-2">
                      {(['targetX', 'targetY', 'targetW', 'targetH'] as const).map((f: string) => (
                        <input key={f} type="number" value={(step as any)?.[f] ?? 0} onChange={(e) => updateStep(i, f as keyof StepData, parseInt(e?.target?.value ?? '0') || 0)} placeholder={f} className="px-2 py-1.5 border border-gray-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-indigo-200" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" onClick={addStep} className="mt-3 flex items-center gap-1 px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 text-sm">+ Add Step</button>
            </div>

            <button onClick={handleSave} disabled={saving} className="flex items-center gap-2 px-6 py-3 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 font-medium shadow-md disabled:opacity-50">
              {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        )}

        {activeTab === 'preview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <DemoViewer demoId={demoId} steps={steps.map((s: StepData, i: number) => ({ id: String(i), ...s }))} primaryColor={primaryColor} title={title} />
          </motion.div>
        )}

        {activeTab === 'embed' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-xl shadow-md p-6">
            <EmbedCodeGenerator demoId={demoId} />
          </motion.div>
        )}
      </main>
    </>
  );
}
