'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Header from '@/app/components/header';
import EmbedCodeGenerator from '@/app/components/embed-code-generator';
import { Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function EmbedPage() {
  const params = useParams();
  const { data: session } = useSession() || {};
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

  return (
    <>
      <Header />
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <Link href={`/demos/${demoId}`} className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-4">
          <ArrowLeft size={16} /> Back to Editor
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Embed: {demo?.title ?? 'Demo'}</h1>
        <div className="bg-white rounded-xl shadow-md p-6">
          <EmbedCodeGenerator demoId={demoId} />
        </div>
      </main>
    </>
  );
}
