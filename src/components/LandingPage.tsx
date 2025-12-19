import { useState } from 'react'
import TitleBar from './TitleBar'
import HeroSection from './HeroSection'
import StatsWidget from './StatsWidget'
import ToolGrid from './ToolGrid'
import Taskbar from './Taskbar'
import { Tool, Stats, User } from '../types'

export default function LandingPage() {
  const [user] = useState<User>({ name: 'Alex' })
  
  const [stats] = useState<Stats>({
    activeProjects: 12,
    eventsProcessed: 8473,
    basisPoints: 125,
    processingAccuracy: 98.7,
  })

  const [tools] = useState<Tool[]>([
    {
      id: 'psychrometric-calculator',
      name: 'Psychrometric Calculator',
      description: 'Calculate air properties and psychrometric processes',
      icon: 'psychrometric-calculator',
    },
    {
      id: 'spec-writer',
      name: 'Spec Writer',
      description: 'Generate and manage equipment specifications',
      icon: 'spec-writer',
    },
    {
      id: 'ai-takeoff',
      name: 'AI Takeoff',
      description: 'Automated quantity takeoff using AI technology',
      icon: 'ai-takeoff',
    },
    {
      id: 'unit-converter',
      name: 'Unit Converter',
      description: 'Convert between different measurement units',
      icon: 'unit-converter',
    },
    {
      id: 'ai-scope-sheet-generator',
      name: 'AI Scope Sheet Generator',
      description: 'Automatically generate scope sheets from drawings',
      icon: 'ai-scope-sheet-generator',
    },
    {
      id: 'procurement-report',
      name: 'Procurement Report',
      description: 'Track and report on procurement activities',
      icon: 'procurement-report',
    },
    {
      id: 'submittal-review',
      name: 'Submittal Review',
      description: 'Review and approve equipment submittals',
      icon: 'submittal-review',
    },
    {
      id: 've-alternate-tool',
      name: 'VE/Alternate Tool',
      description: 'Evaluate value engineering and alternate options',
      icon: 've-alternate-tool',
    },
    {
      id: 'sound-analyzer',
      name: 'Sound Analyzer',
      description: 'Convert dB octaves to dBA or NC ratings',
      icon: 'sound-analyzer',
    },
    {
      id: 'proposal-maker',
      name: 'Proposal Maker',
      description: 'Create and manage project proposals',
      icon: 'proposal-maker',
    },
    {
      id: 'submittal-approval-flow',
      name: 'Submittal Approval Flow',
      description: 'Manage submittal approval workflows',
      icon: 'submittal-approval-flow',
    },
    {
      id: 'credit-check-flow',
      name: 'Credit Check Flow',
      description: 'Process and track credit check workflows',
      icon: 'credit-check-flow',
    },
    {
      id: 'statistical-anomaly-detection',
      name: 'Statistical Anomaly Detection',
      description: 'Identify anomalies in project data',
      icon: 'statistical-anomaly-detection',
    },
    {
      id: 'analytics-dashboard',
      name: 'Analytics Dashboard',
      description: 'View comprehensive project analytics',
      icon: 'analytics-dashboard',
    },
  ])

  return (
    <div className="min-h-screen bg-gradient-to-br from-bv-blue-400 via-bv-blue-300 to-bv-blue-100">
      <TitleBar userName={user.name} />
      <div className="pt-12 pb-16">
        <HeroSection userName={user.name} />
        <StatsWidget stats={stats} />
        <ToolGrid tools={tools} />
      </div>
      <Taskbar />
    </div>
  )
}

