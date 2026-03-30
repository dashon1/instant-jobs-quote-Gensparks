export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const { demoId, eventType, stepIndex, visitorId } = await req.json();
    if (!demoId || !eventType) {
      return NextResponse.json({ error: 'demoId and eventType required' }, { status: 400 });
    }
    await prisma.demoAnalytic.create({
      data: {
        demoId,
        eventType,
        stepIndex: stepIndex ?? 0,
        visitorId: visitorId || 'anonymous',
      },
    });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Track analytics error:', error);
    return NextResponse.json({ error: 'Failed to track' }, { status: 500 });
  }
}
