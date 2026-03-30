export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const demos = await prisma.demo.findMany({
      where: { userId: session.user.id },
      select: { id: true, title: true },
    });
    const demoIds = demos?.map((d: any) => d?.id) ?? [];
    const analytics = await prisma.demoAnalytic.groupBy({
      by: ['demoId', 'eventType'],
      where: { demoId: { in: demoIds } },
      _count: { id: true },
    });
    const result = demos?.map((demo: any) => {
      const demoAnalytics = (analytics ?? []).filter((a: any) => a?.demoId === demo?.id);
      const views = demoAnalytics?.find((a: any) => a?.eventType === 'view')?._count?.id ?? 0;
      const completions = demoAnalytics?.find((a: any) => a?.eventType === 'complete')?._count?.id ?? 0;
      const stepViews = demoAnalytics?.find((a: any) => a?.eventType === 'step_view')?._count?.id ?? 0;
      return { ...demo, views, completions, stepViews, completionRate: views > 0 ? Math.round((completions / views) * 100) : 0 };
    }) ?? [];
    const totalViews = result?.reduce((acc: number, d: any) => acc + (d?.views ?? 0), 0) ?? 0;
    const totalCompletions = result?.reduce((acc: number, d: any) => acc + (d?.completions ?? 0), 0) ?? 0;
    return NextResponse.json({
      demos: result,
      totals: {
        views: totalViews,
        completions: totalCompletions,
        completionRate: totalViews > 0 ? Math.round((totalCompletions / totalViews) * 100) : 0,
        demoCount: demos?.length ?? 0,
      },
    });
  } catch (error: any) {
    console.error('Analytics error:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
