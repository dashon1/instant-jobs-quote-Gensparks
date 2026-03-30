
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../../../../lib/prisma';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string; stepId: string } }
) {
  try {
    const body = await request.json();
    const { title, content, selector, position, order, isInteractive, actionType, actionValue } = body;

    const step = await prisma.step.update({
      where: { id: params.stepId },
      data: {
        title,
        content,
        selector,
        position,
        order,
        isInteractive,
        actionType,
        actionValue,
        updatedAt: new Date()
      }
    });

    return NextResponse.json(step);
  } catch (error) {
    console.error('Error updating step:', error);
    return NextResponse.json({ error: 'Failed to update step' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string; stepId: string } }
) {
  try {
    await prisma.step.delete({
      where: { id: params.stepId }
    });

    return NextResponse.json({ message: 'Step deleted successfully' });
  } catch (error) {
    console.error('Error deleting step:', error);
    return NextResponse.json({ error: 'Failed to delete step' }, { status: 500 });
  }
}
