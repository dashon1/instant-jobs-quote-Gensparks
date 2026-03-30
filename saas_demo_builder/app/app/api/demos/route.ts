export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const demos = await prisma.demo.findMany({
      where: { userId: session.user.id },
      include: { steps: { orderBy: { order: 'asc' } }, _count: { select: { analytics: true } } },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(demos);
  } catch (error: any) {
    console.error('Get demos error:', error);
    return NextResponse.json({ error: 'Failed to fetch demos' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const { title, description, primaryColor, steps } = await req.json();
    if (!title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }
    const demo = await prisma.demo.create({
      data: {
        title,
        description: description || '',
        primaryColor: primaryColor || '#6366F1',
        userId: session.user.id,
        steps: {
          create: (steps ?? []).map((s: any, i: number) => ({
            order: i,
            title: s?.title || `Step ${i + 1}`,
            content: s?.content || '',
            targetX: s?.targetX ?? 50,
            targetY: s?.targetY ?? 50,
            targetW: s?.targetW ?? 200,
            targetH: s?.targetH ?? 100,
          })),
        },
      },
      include: { steps: { orderBy: { order: 'asc' } } },
    });
    return NextResponse.json(demo);
  } catch (error: any) {
    console.error('Create demo error:', error);
    return NextResponse.json({ error: 'Failed to create demo' }, { status: 500 });
  }
}
