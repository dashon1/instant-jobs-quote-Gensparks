'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Header from '@/app/components/header';
import DemoCard from '@/app/components/demo-card';
import { PlusCircle, LayoutDashboard, Eye, CheckCircle, Layers, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const [demos, setDemos] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/login');
  }, [status, router]);

  useEffect(() => {
    if (status !== 'authenticated') return;
    const fetchData = async () => {
      try {
        const [demosRes, analyticsRes] = await Promise.all([
          fetch('/api/demos'),
          fetch('/api/analytics'),
        ]);
        const demosData = await demosRes.json();
        const analyticsData = await analyticsRes.json();
        setDemos(Array.isArray(demosData) ? demosData : []);
        setAnalytics(analyticsData ?? null);
      } catch (err: any) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [status]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this demo?')) return;
    try {
      await fetch(`/api/demos/${id}`, { method: 'DELETE' });
      setDemos((prev) => (prev ?? []).filter((d: any) => d?.id !== id));
    } catch (err: any) {
      console.error('Delete error:', err);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <>
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <Loader2 className="animate-spin text-indigo-500" size={32} />
        </div>
      </>
    );
  }

  const totals = analytics?.totals ?? { views: 0, completions: 0, completionRate: 0, demoCount: 0 };

  return (
    <>
      <Header />
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <LayoutDashboard size={24} className="text-indigo-500" /> Dashboard
            </h1>
            <p className="text-gray-500 mt-1">Manage your interactive product demos</p>
          </div>
          <Link
            href="/demos/new"
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition-colors font-medium shadow-md"
          >
            <PlusCircle size={18} /> New Demo
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Demos', value: totals?.demoCount ?? 0, icon: Layers, color: 'bg-indigo-50 text-indigo-600' },
            { label: 'Total Views', value: totals?.views ?? 0, icon: Eye, color: 'bg-blue-50 text-blue-600' },
            { label: 'Completions', value: totals?.completions ?? 0, icon: CheckCircle, color: 'bg-green-50 text-green-600' },
            { label: 'Completion Rate', value: `${totals?.completionRate ?? 0}%`, icon: CheckCircle, color: 'bg-purple-50 text-purple-600' },
          ].map((stat: any, i: number) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl shadow-md p-5"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Demo List */}
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Your Demos</h2>
        {(demos?.length ?? 0) === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-white rounded-xl shadow-sm"
          >
            <Layers size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 mb-4">No demos yet. Create your first interactive demo!</p>
            <Link
              href="/demos/new"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 transition-colors"
            >
              <PlusCircle size={18} /> Create Demo
            </Link>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(demos ?? []).map((demo: any) => (
              <DemoCard key={demo?.id} demo={demo} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
