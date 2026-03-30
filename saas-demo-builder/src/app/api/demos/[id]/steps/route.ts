
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../../../lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const steps = await prisma.step.findMany({
      where: { demoId: params.id },
      orderBy: { order: 'asc' }
    });

    return NextResponse.json(steps);
  } catch (error) {
    console.error('Error fetching steps:', error);
    return NextResponse.json({ error: 'Failed to fetch steps' }, { status: 500 });
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { title, content, selector, position, isInteractive, actionType, actionValue } = body;

    // Get the next order number
    const maxOrder = await prisma.step.aggregate({
      where: { demoId: params.id },
      _max: { order: true }
    });

    const step = await prisma.step.create({
      data: {
        demoId: params.id,
        title,
        content,
        selector,
        position,
        order: (maxOrder._max.order || 0) + 1,
        isInteractive,
        actionType,
        actionValue
      }
    });

    return NextResponse.json(step, { status: 201 });
  } catch (error) {
    console.error('Error creating step:', error);
    return NextResponse.json({ error: 'Failed to create step' }, { status: 500 });
  }
}
