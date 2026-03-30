'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import DemoViewer from '@/app/components/demo-viewer';
import { Loader2 } from 'lucide-react';

export default function EmbedViewPage() {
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

  if (loading) return (<div className="flex items-center justify-center min-h-screen bg-gray-50"><Loader2 className="animate-spin text-indigo-500" size={32} /></div>);
  if (!demo) return (<div className="flex items-center justify-center min-h-screen bg-gray-50 text-gray-500">Demo not found</div>);

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <DemoViewer
        demoId={demoId}
        steps={(demo?.steps ?? []).map((s: any) => ({ id: s?.id ?? '', title: s?.title ?? '', content: s?.content ?? '', targetX: s?.targetX ?? 50, targetY: s?.targetY ?? 50, targetW: s?.targetW ?? 200, targetH: s?.targetH ?? 100 }))}
        primaryColor={demo?.primaryColor ?? '#6366F1'}
        title={demo?.title ?? ''}
        embedded
      />
    </div>
  );
}
