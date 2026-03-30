'use client';

import Header from '@/app/components/header';
import { BookOpen, Code, Zap, Play, Palette, BarChart3, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const sections = [
  {
    icon: Zap,
    title: 'Quick Start',
    content: `1. Navigate to the **Dashboard** and click **"New Demo"** to create your first interactive demo.\n2. Give it a title and description that describes the product feature you want to showcase.\n3. Add **steps** — each step represents a tooltip or highlight that guides viewers through the demo.\n4. For each step, set the title, description text, and position (X, Y) and dimensions (Width, Height) of the highlight area.\n5. Choose a **primary color** that matches your brand.\n6. Click **Save** and use the **Preview** tab to test your demo.`,
  },
  {
    icon: Play,
    title: 'Creating Demo Steps',
    content: `Each demo consists of interactive steps that highlight areas on a simulated dashboard:\n\n- **Title**: The heading shown in the tooltip popup\n- **Content**: Description text explaining the feature\n- **Target X / Y**: The pixel position (from top-left) where the highlight box appears\n- **Target Width / Height**: The size of the highlighted area\n\nSteps are shown in order — viewers navigate with Next/Back buttons. Position values are in pixels relative to the demo container.`,
  },
  {
    icon: Palette,
    title: 'Color Customization',
    content: `Match your demos to your brand identity:\n\n- Select from **10 preset colors** or use the color picker for a custom shade\n- The primary color is applied to: tooltip badges, highlight borders, progress indicators, and CTA buttons\n- Changes preview instantly in the editor\n- Each demo can have its own unique color scheme`,
  },
  {
    icon: Code,
    title: 'Embedding Demos',
    content: `Share your demos anywhere with an iframe embed code:\n\n\`\`\`html\n<iframe\n  src="https://your-domain.com/demos/DEMO_ID/view"\n  width="100%"\n  height="600px"\n  frameborder="0"\n  allow="fullscreen"\n></iframe>\n\`\`\`\n\nCustomize width and height in the Embed tab. The embed view is a standalone page without the header, optimized for iframe display.`,
  },
  {
    icon: BarChart3,
    title: 'Analytics Tracking',
    content: `Every demo automatically tracks engagement:\n\n- **Views**: Counted when someone starts the demo\n- **Step Views**: Tracked for each step a viewer navigates to\n- **Completions**: Recorded when a viewer reaches the final step\n- **Completion Rate**: Percentage of viewers who complete all steps\n\nAll analytics are accessible from the **Analytics** page in the main navigation.`,
  },
  {
    icon: Globe,
    title: 'Publishing',
    content: `Toggle the **Published** switch in the demo editor to control visibility:\n\n- **Draft**: Only you can access the demo (requires authentication)\n- **Published**: Anyone with the link or embed code can view the demo\n\nPublished demos are accessible via the \`/demos/[id]/view\` URL path without login.`,
  },
];

export default function DocsPage() {
  return (
    <>
      <Header />
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <BookOpen size={24} className="text-indigo-500" /> Documentation
          </h1>
          <p className="text-gray-500 mt-1">Learn how to create and share interactive product demos</p>
        </div>

        <div className="space-y-6">
          {sections.map((section: any, i: number) => {
            const Icon = section.icon;
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-500">
                    <Icon size={20} />
                  </div>
                  <h2 className="text-lg font-semibold text-gray-800">{section.title}</h2>
                </div>
                <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
                  {(section.content ?? '').split('\n').map((line: string, j: number) => {
                    if (line?.startsWith?.('```')) return null;
                    const formatted = line
                      ?.replace?.(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                      ?.replace?.(/`(.*?)`/g, '<code class="px-1.5 py-0.5 bg-gray-100 rounded text-indigo-600 text-xs">$1</code>') ?? '';
                    return <p key={j} className="mb-1" dangerouslySetInnerHTML={{ __html: formatted }} />;
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </main>
    </>
  );
}
