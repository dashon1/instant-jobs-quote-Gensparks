
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: { demoId: string } }
) {
  const { searchParams } = new URL(request.url);
  const width = searchParams.get('width') || '800';
  const height = searchParams.get('height') || '600';
  const theme = searchParams.get('theme') || 'light';

  // Generate the embed script
  const script = `
(function() {
  var embedContainer = document.currentScript.parentElement;
  var iframe = document.createElement('iframe');
  
  iframe.src = '${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/embed/${params.demoId}?theme=${theme}';
  iframe.width = '${width}';
  iframe.height = '${height}';
  iframe.frameBorder = '0';
  iframe.style.border = 'none';
  iframe.style.borderRadius = '8px';
  iframe.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
  
  // Add responsive behavior
  iframe.style.maxWidth = '100%';
  iframe.style.display = 'block';
  
  embedContainer.appendChild(iframe);
  
  // Track embed load
  fetch('${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/api/analytics/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      demoId: '${params.demoId}',
      sessionId: 'embed_' + Date.now() + '_' + Math.random(),
      eventType: 'DEMO_START'
    })
  }).catch(() => {}); // Silent fail for analytics
})();
  `;

  return new NextResponse(script.trim(), {
    headers: {
      'Content-Type': 'application/javascript',
      'Cache-Control': 'public, max-age=3600'
    }
  });
}
