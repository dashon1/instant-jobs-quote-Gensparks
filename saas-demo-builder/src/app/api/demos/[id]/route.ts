
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const demo = await prisma.demo.findUnique({
      where: { id: params.id },
      include: {
        steps: {
          orderBy: { order: 'asc' }
        },
        brand: true,
        user: {
          select: { id: true, name: true, email: true }
        }
      }
    });

    if (!demo) {
      return NextResponse.json({ error: 'Demo not found' }, { status: 404 });
    }

    return NextResponse.json(demo);
  } catch (error) {
    console.error('Error fetching demo:', error);
    return NextResponse.json({ error: 'Failed to fetch demo' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { title, description, isPublished, startUrl, targetSelector } = body;

    const demo = await prisma.demo.update({
      where: { id: params.id },
      data: {
        title,
        description,
        isPublished,
        startUrl,
        targetSelector,
        updatedAt: new Date()
      },
      include: {
        steps: {
          orderBy: { order: 'asc' }
        },
        brand: true
      }
    });

    return NextResponse.json(demo);
  } catch (error) {
    console.error('Error updating demo:', error);
    return NextResponse.json({ error: 'Failed to update demo' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.demo.delete({
      where: { id: params.id }
    });

    return NextResponse.json({ message: 'Demo deleted successfully' });
  } catch (error) {
    console.error('Error deleting demo:', error);
    return NextResponse.json({ error: 'Failed to delete demo' }, { status: 500 });
  }
}
