
'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

interface Demo {
  id: string
  title: string
  description?: string
  isPublished: boolean
  createdAt: string
  updatedAt: string
  userId: string
  steps: Step[]
  brand?: Brand
}

interface Step {
  id: string
  demoId: string
  order: number
  title: string
  content: string
  selector: string
  position: 'TOP' | 'BOTTOM' | 'LEFT' | 'RIGHT' | 'CENTER'
  isInteractive: boolean
  actionType?: 'CLICK' | 'HOVER' | 'FORM_FILL' | 'NAVIGATE' | 'WAIT'
  actionValue?: string
  autoAdvance: boolean
  advanceDelay?: number
}

interface Brand {
  id: string
  demoId: string
  primaryColor: string
  secondaryColor: string
  accentColor: string
  textColor: string
  backgroundColor: string
  fontFamily: string
  fontSize: string
  logoUrl?: string
  logoWidth: number
  logoHeight: number
  tooltipBorderRadius: number
  tooltipShadow: boolean
}

interface DemoContextType {
  currentDemo: Demo | null
  setCurrentDemo: (demo: Demo | null) => void
  refreshDemos: number
  triggerRefresh: () => void
  isPlaying: boolean
  setIsPlaying: (playing: boolean) => void
  currentStep: number
  setCurrentStep: (step: number) => void
}

const DemoContext = createContext<DemoContextType | undefined>(undefined)

export function DemoProvider({ children }: { children: ReactNode }) {
  const [currentDemo, setCurrentDemo] = useState<Demo | null>(null)
  const [refreshDemos, setRefreshDemos] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)

  const triggerRefresh = () => {
    setRefreshDemos(prev => prev + 1)
  }

  const value = {
    currentDemo,
    setCurrentDemo,
    refreshDemos,
    triggerRefresh,
    isPlaying,
    setIsPlaying,
    currentStep,
    setCurrentStep
  }

  return (
    <DemoContext.Provider value={value}>
      {children}
    </DemoContext.Provider>
  )
}

export function useDemoContext() {
  const context = useContext(DemoContext)
  if (context === undefined) {
    throw new Error('useDemoContext must be used within a DemoProvider')
  }
  return context
}
