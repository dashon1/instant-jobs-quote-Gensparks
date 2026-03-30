
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { demoId, sessionId, eventType, stepId, data, duration } = body;

    if (!demoId || !sessionId || !eventType) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Get user context from headers
    const userAgent = request.headers.get('user-agent') || '';
    const referrer = request.headers.get('referer') || '';
    const forwarded = request.headers.get('x-forwarded-for') || '';
    const ip = forwarded.split(',')[0] || 'unknown';

    const analytics = await prisma.analytics.create({
      data: {
        demoId,
        sessionId,
        eventType,
        stepId,
        data,
        duration,
        userAgent,
        ipAddress: ip,
        referrer
      }
    });

    return NextResponse.json(analytics, { status: 201 });
  } catch (error) {
    console.error('Error tracking analytics:', error);
    return NextResponse.json({ error: 'Failed to track event' }, { status: 500 });
  }
}
