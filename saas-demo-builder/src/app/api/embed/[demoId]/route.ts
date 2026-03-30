
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { demoId: string } }
) {
  try {
    const demo = await prisma.demo.findUnique({
      where: { 
        id: params.demoId,
        isPublished: true 
      },
      include: {
        steps: {
          orderBy: { order: 'asc' }
        },
        brand: true
      }
    });

    if (!demo) {
      return NextResponse.json({ error: 'Demo not found or not published' }, { status: 404 });
    }

    // Return the demo data that will be used by the embed player
    return NextResponse.json(demo);
  } catch (error) {
    console.error('Error fetching embed demo:', error);
    return NextResponse.json({ error: 'Failed to fetch demo' }, { status: 500 });
  }
}
