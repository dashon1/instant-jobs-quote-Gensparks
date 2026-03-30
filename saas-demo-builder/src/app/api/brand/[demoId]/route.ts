
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { demoId: string } }
) {
  try {
    const brand = await prisma.brand.findUnique({
      where: { demoId: params.demoId }
    });

    if (!brand) {
      return NextResponse.json({ error: 'Brand settings not found' }, { status: 404 });
    }

    return NextResponse.json(brand);
  } catch (error) {
    console.error('Error fetching brand:', error);
    return NextResponse.json({ error: 'Failed to fetch brand settings' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { demoId: string } }
) {
  try {
    const body = await request.json();
    const { 
      primaryColor, 
      secondaryColor, 
      accentColor, 
      textColor, 
      backgroundColor,
      fontFamily,
      fontSize,
      logoUrl,
      logoWidth,
      logoHeight,
      tooltipBorderRadius,
      tooltipShadow
    } = body;

    const brand = await prisma.brand.upsert({
      where: { demoId: params.demoId },
      update: {
        primaryColor,
        secondaryColor,
        accentColor,
        textColor,
        backgroundColor,
        fontFamily,
        fontSize,
        logoUrl,
        logoWidth,
        logoHeight,
        tooltipBorderRadius,
        tooltipShadow,
        updatedAt: new Date()
      },
      create: {
        demoId: params.demoId,
        primaryColor,
        secondaryColor,
        accentColor,
        textColor,
        backgroundColor,
        fontFamily,
        fontSize,
        logoUrl,
        logoWidth,
        logoHeight,
        tooltipBorderRadius,
        tooltipShadow
      }
    });

    return NextResponse.json(brand);
  } catch (error) {
    console.error('Error updating brand:', error);
    return NextResponse.json({ error: 'Failed to update brand settings' }, { status: 500 });
  }
}
