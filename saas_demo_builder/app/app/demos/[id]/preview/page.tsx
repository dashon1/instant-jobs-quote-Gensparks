'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Header from '@/app/components/header';
import DemoViewer from '@/app/components/demo-viewer';
import { Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function PreviewPage() {
  const params = useParams();
  const demoId = (params?.id as string) ?? '';
  const [demo, setDemo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!demoId) return;
    fetch(`/api/demos/${demoId}`)
      .then((r) => r.json())
      .then((d) => setDemo(d))
      .catch((e: any) => console.error(e))
      .finally(() => setLoading(false));
  }, [demoId]);

  if (loading) return (<><Header /><div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="animate-spin text-indigo-500" size={32} /></div></>);
  if (!demo) return (<><Header /><div className="text-center py-20 text-gray-500">Demo not found</div></>);

  return (
    <>
      <Header />
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <Link href={`/demos/${demoId}`} className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-4">
          <ArrowLeft size={16} /> Back to Editor
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">{demo?.title ?? 'Preview'}</h1>
        <DemoViewer
          demoId={demoId}
          steps={(demo?.steps ?? []).map((s: any) => ({ id: s?.id ?? '', title: s?.title ?? '', content: s?.content ?? '', targetX: s?.targetX ?? 50, targetY: s?.targetY ?? 50, targetW: s?.targetW ?? 200, targetH: s?.targetH ?? 100 }))}
          primaryColor={demo?.primaryColor ?? '#6366F1'}
          title={demo?.title ?? ''}
        />
      </main>
    </>
  );
}
