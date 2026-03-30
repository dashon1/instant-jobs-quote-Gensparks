export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const demo = await prisma.demo.findUnique({
      where: { id: params?.id },
      include: { steps: { orderBy: { order: 'asc' } }, user: { select: { name: true } } },
    });
    if (!demo) return NextResponse.json({ error: 'Demo not found' }, { status: 404 });
    return NextResponse.json(demo);
  } catch (error: any) {
    console.error('Get demo error:', error);
    return NextResponse.json({ error: 'Failed to fetch demo' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const { title, description, primaryColor, isPublished, steps } = await req.json();
    const existing = await prisma.demo.findUnique({ where: { id: params?.id } });
    if (!existing || existing?.userId !== session.user.id) {
      return NextResponse.json({ error: 'Not found or unauthorized' }, { status: 404 });
    }
    // Delete old steps and recreate
    if (steps) {
      await prisma.demoStep.deleteMany({ where: { demoId: params?.id } });
    }
    const demo = await prisma.demo.update({
      where: { id: params?.id },
      data: {
        title: title ?? existing.title,
        description: description ?? existing.description,
        primaryColor: primaryColor ?? existing.primaryColor,
        isPublished: isPublished ?? existing.isPublished,
        ...(steps ? {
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
        } : {}),
      },
      include: { steps: { orderBy: { order: 'asc' } } },
    });
    return NextResponse.json(demo);
  } catch (error: any) {
    console.error('Update demo error:', error);
    return NextResponse.json({ error: 'Failed to update demo' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const existing = await prisma.demo.findUnique({ where: { id: params?.id } });
    if (!existing || existing?.userId !== session.user.id) {
      return NextResponse.json({ error: 'Not found or unauthorized' }, { status: 404 });
    }
    await prisma.demo.delete({ where: { id: params?.id } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Delete demo error:', error);
    return NextResponse.json({ error: 'Failed to delete demo' }, { status: 500 });
  }
}
