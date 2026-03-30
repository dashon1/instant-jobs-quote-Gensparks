
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { demoId: string } }
) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || '7d';

    // Calculate date range
    const now = new Date();
    let startDate = new Date();
    
    switch (period) {
      case '1d':
        startDate.setDate(now.getDate() - 1);
        break;
      case '7d':
        startDate.setDate(now.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(now.getDate() - 30);
        break;
      default:
        startDate.setDate(now.getDate() - 7);
    }

    // Get analytics data
    const analytics = await prisma.analytics.findMany({
      where: {
        demoId: params.demoId,
        timestamp: {
          gte: startDate
        }
      },
      orderBy: { timestamp: 'asc' }
    });

    // Calculate metrics
    const totalViews = analytics.filter(a => a.eventType === 'DEMO_START').length;
    const completions = analytics.filter(a => a.eventType === 'DEMO_END').length;
    const completionRate = totalViews > 0 ? (completions / totalViews) * 100 : 0;

    // Group by date for charts
    const dailyViews = analytics
      .filter(a => a.eventType === 'DEMO_START')
      .reduce((acc: Record<string, number>, curr) => {
        const date = curr.timestamp.toISOString().split('T')[0];
        acc[date] = (acc[date] || 0) + 1;
        return acc;
      }, {});

    // Step performance
    const stepViews = analytics
      .filter(a => a.eventType === 'STEP_VIEW' && a.stepId)
      .reduce((acc: Record<string, number>, curr) => {
        const stepId = curr.stepId!;
        acc[stepId] = (acc[stepId] || 0) + 1;
        return acc;
      }, {});

    return NextResponse.json({
      totalViews,
      completions,
      completionRate,
      dailyViews,
      stepViews,
      period
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
