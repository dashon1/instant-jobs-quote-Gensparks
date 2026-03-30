'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Header from '@/app/components/header';
import { BarChart3, Eye, CheckCircle, Loader2, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const AnalyticsChart = dynamic(() => import('@/app/components/analytics-chart'), { ssr: false, loading: () => <div className="h-64 bg-gray-100 rounded-xl animate-pulse" /> });

export default function AnalyticsPage() {
  const { data: session, status } = useSession() || {};
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/login');
  }, [status, router]);

  useEffect(() => {
    if (status !== 'authenticated') return;
    fetch('/api/analytics')
      .then((r) => r.json())
      .then((d) => setData(d))
      .catch((e: any) => console.error(e))
      .finally(() => setLoading(false));
  }, [status]);

  if (status === 'loading' || loading) {
    return (<><Header /><div className="flex items-center justify-center min-h-[60vh]"><Loader2 className="animate-spin text-indigo-500" size={32} /></div></>);
  }

  const totals = data?.totals ?? { views: 0, completions: 0, completionRate: 0, demoCount: 0 };
  const demos = data?.demos ?? [];

  return (
    <>
      <Header />
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <BarChart3 size={24} className="text-indigo-500" /> Analytics
          </h1>
          <p className="text-gray-500 mt-1">Track how your demos are performing</p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Views', value: totals?.views ?? 0, icon: Eye, color: 'bg-blue-50 text-blue-600' },
            { label: 'Completions', value: totals?.completions ?? 0, icon: CheckCircle, color: 'bg-green-50 text-green-600' },
            { label: 'Completion Rate', value: `${totals?.completionRate ?? 0}%`, icon: TrendingUp, color: 'bg-purple-50 text-purple-600' },
            { label: 'Active Demos', value: totals?.demoCount ?? 0, icon: BarChart3, color: 'bg-indigo-50 text-indigo-600' },
          ].map((stat: any, i: number) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-xl shadow-md p-5">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${stat.color}`}>
                <stat.icon size={20} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Chart */}
        {(demos?.length ?? 0) > 0 && (
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h2 className="font-semibold text-gray-800 mb-4">Views vs Completions by Demo</h2>
            <div className="h-72">
              <AnalyticsChart demos={demos} />
            </div>
          </div>
        )}

        {/* Per-demo table */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">Per-Demo Breakdown</h2>
          </div>
          {(demos?.length ?? 0) === 0 ? (
            <div className="px-6 py-12 text-center text-gray-400">No analytics data yet. Create and share a demo to start tracking.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr className="bg-gray-50">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Demo</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Views</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Completions</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Step Views</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Rate</th>
                </tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {(demos ?? []).map((demo: any) => (
                    <tr key={demo?.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 text-sm font-medium text-gray-800">{demo?.title ?? 'Untitled'}</td>
                      <td className="px-6 py-4 text-sm text-right text-gray-600">{demo?.views ?? 0}</td>
                      <td className="px-6 py-4 text-sm text-right text-gray-600">{demo?.completions ?? 0}</td>
                      <td className="px-6 py-4 text-sm text-right text-gray-600">{demo?.stepViews ?? 0}</td>
                      <td className="px-6 py-4 text-sm text-right">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${(demo?.completionRate ?? 0) > 50 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {demo?.completionRate ?? 0}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
