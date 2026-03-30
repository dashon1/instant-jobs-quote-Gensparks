
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const demos = await prisma.demo.findMany({
      include: {
        steps: {
          orderBy: { order: 'asc' }
        },
        brand: true,
        _count: {
          select: { analytics: true }
        }
      },
      orderBy: { updatedAt: 'desc' }
    });
    
    return NextResponse.json(demos);
  } catch (error) {
    console.error('Error fetching demos:', error);
    return NextResponse.json({ error: 'Failed to fetch demos' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, userId } = body;

    if (!title || !userId) {
      return NextResponse.json({ error: 'Title and userId are required' }, { status: 400 });
    }

    const demo = await prisma.demo.create({
      data: {
        title,
        description,
        userId,
        brand: {
          create: {
            // Default brand settings
          }
        }
      },
      include: {
        steps: true,
        brand: true
      }
    });

    return NextResponse.json(demo, { status: 201 });
  } catch (error) {
    console.error('Error creating demo:', error);
    return NextResponse.json({ error: 'Failed to create demo' }, { status: 500 });
  }
}
