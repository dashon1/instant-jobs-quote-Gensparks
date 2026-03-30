'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, Play, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Step {
  id: string;
  title: string;
  content: string;
  targetX: number;
  targetY: number;
  targetW: number;
  targetH: number;
}

interface DemoViewerProps {
  demoId: string;
  steps: Step[];
  primaryColor: string;
  title: string;
  embedded?: boolean;
}

export default function DemoViewer({ demoId, steps, primaryColor, title, embedded }: DemoViewerProps) {
  const safeSteps = steps ?? [];
  const [currentStep, setCurrentStep] = useState(-1);
  const [completed, setCompleted] = useState(false);
  const color = primaryColor || '#6366F1';

  const trackEvent = useCallback(async (eventType: string, stepIndex?: number) => {
    try {
      await fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ demoId, eventType, stepIndex: stepIndex ?? 0, visitorId: 'viewer' }),
      });
    } catch (e: any) {
      console.error('Track error:', e);
    }
  }, [demoId]);

  const startDemo = useCallback(() => {
    setCurrentStep(0);
    setCompleted(false);
    trackEvent('view');
  }, [trackEvent]);

  const nextStep = useCallback(() => {
    if (currentStep < safeSteps.length - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      trackEvent('step_view', next);
    } else {
      setCompleted(true);
      setCurrentStep(-1);
      trackEvent('complete');
    }
  }, [currentStep, safeSteps.length, trackEvent]);

  const prevStep = useCallback(() => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  }, [currentStep]);

  const activeStep = currentStep >= 0 ? safeSteps?.[currentStep] : null;

  return (
    <div className={`relative w-full ${embedded ? 'min-h-[500px]' : 'min-h-[600px]'} bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden`}>
      {/* Simulated Dashboard Background */}
      <div className="absolute inset-0 p-6">
        <div className="h-full bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800">{title || 'Product Demo'}</h2>
              <p className="text-sm text-gray-400">Interactive walkthrough</p>
            </div>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
          </div>

          {/* Mock Dashboard Elements */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {['Tasks', 'Projects', 'Team'].map((label: string, i: number) => (
              <div key={label} className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">{label}</p>
                <p className="text-2xl font-bold text-gray-800">{[24, 8, 12][i]}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-gray-50 rounded-lg p-4 h-32">
              <p className="text-xs text-gray-400 mb-2">Recent Activity</p>
              {['Design review completed', 'New task assigned', 'Sprint planned'].map((t: string) => (
                <p key={t} className="text-xs text-gray-600 py-1">{t}</p>
              ))}
            </div>
            <div className="bg-gray-50 rounded-lg p-4 h-32">
              <p className="text-xs text-gray-400 mb-2">Quick Actions</p>
              <div className="flex flex-wrap gap-2">
                {['Create Task', 'New Project', 'Invite'].map((a: string) => (
                  <span key={a} className="px-2 py-1 bg-white rounded text-xs text-gray-600 shadow-sm">{a}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs text-gray-400 mb-2">Timeline</p>
            <div className="space-y-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d: string, i: number) => (
                <div key={d} className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 w-8">{d}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div className="h-2 rounded-full" style={{ width: `${[80, 60, 90, 45, 70][i]}%`, backgroundColor: color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Highlight Area */}
      <AnimatePresence>
        {activeStep && (
          <motion.div
            key={currentStep}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10"
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/30" />
            {/* Highlight box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute tooltip-pulse rounded-lg"
              style={{
                left: `${activeStep?.targetX ?? 50}px`,
                top: `${activeStep?.targetY ?? 50}px`,
                width: `${activeStep?.targetW ?? 200}px`,
                height: `${activeStep?.targetH ?? 100}px`,
                border: `3px solid ${color}`,
                backgroundColor: `${color}15`,
              }}
            />
            {/* Tooltip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute z-20 w-72 bg-white rounded-xl shadow-xl p-4"
              style={{
                left: `${Math.min((activeStep?.targetX ?? 50) + (activeStep?.targetW ?? 200) + 16, 500)}px`,
                top: `${activeStep?.targetY ?? 50}px`,
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: color }}>
                  Step {currentStep + 1} of {safeSteps.length}
                </span>
                <button onClick={() => { setCurrentStep(-1); setCompleted(false); }} className="text-gray-400 hover:text-gray-600">
                  <X size={14} />
                </button>
              </div>
              <h4 className="font-semibold text-gray-800 mb-1">{activeStep?.title ?? ''}</h4>
              <p className="text-sm text-gray-500 mb-3">{activeStep?.content ?? ''}</p>
              <div className="flex items-center gap-2">
                {currentStep > 0 && (
                  <button onClick={prevStep} className="flex items-center gap-1 px-3 py-1.5 text-sm bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition">
                    <ChevronLeft size={14} /> Back
                  </button>
                )}
                <button
                  onClick={nextStep}
                  className="flex items-center gap-1 px-3 py-1.5 text-sm text-white rounded-lg hover:opacity-90 transition ml-auto"
                  style={{ backgroundColor: color }}
                >
                  {currentStep < safeSteps.length - 1 ? (<>Next <ChevronRight size={14} /></>) : 'Finish'}
                </button>
              </div>
              {/* Progress dots */}
              <div className="flex items-center justify-center gap-1 mt-3">
                {safeSteps.map((_: any, i: number) => (
                  <div
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full transition-colors ${
                      i === currentStep ? 'scale-125' : 'opacity-50'
                    }`}
                    style={{ backgroundColor: i <= currentStep ? color : '#D1D5DB' }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Start / Complete Overlay */}
      {currentStep === -1 && !completed && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/20">
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={startDemo}
            className="flex items-center gap-2 px-6 py-3 text-white rounded-xl shadow-lg hover:opacity-90 transition text-lg font-semibold"
            style={{ backgroundColor: color }}
          >
            <Play size={22} /> Start Demo
          </motion.button>
        </div>
      )}

      {completed && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/20">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-xl shadow-xl p-8 text-center max-w-sm"
          >
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
              <span className="text-3xl">🎉</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Demo Complete!</h3>
            <p className="text-sm text-gray-500 mb-4">You&apos;ve explored all the key features.</p>
            <button
              onClick={startDemo}
              className="flex items-center gap-2 mx-auto px-5 py-2 text-white rounded-lg hover:opacity-90 transition"
              style={{ backgroundColor: color }}
            >
              <RotateCcw size={16} /> Restart
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
