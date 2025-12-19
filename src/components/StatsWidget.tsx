import { Stats } from '../types'
import { FolderKanban, Activity, TrendingUp, CheckCircle2 } from 'lucide-react'

interface StatsWidgetProps {
  stats: Stats;
}

export default function StatsWidget({ stats }: StatsWidgetProps) {
  const statItems = [
    {
      label: 'Active Projects',
      value: stats.activeProjects,
      icon: FolderKanban,
      color: 'text-bv-blue-400',
    },
    {
      label: 'Events Processed (This Week)',
      value: stats.eventsProcessed.toLocaleString(),
      icon: Activity,
      color: 'text-success',
    },
    {
      label: 'Basis Points Captured',
      value: stats.basisPoints.toLocaleString(),
      icon: TrendingUp,
      color: 'text-warning',
    },
    {
      label: 'Processing Accuracy',
      value: `${stats.processingAccuracy}%`,
      icon: CheckCircle2,
      color: 'text-success',
    },
  ]

  return (
    <div className="xp-window p-6 max-w-4xl mx-auto mb-8 shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems.map((item, index) => {
          const Icon = item.icon
          return (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-xp border border-gray-300 shadow-xp"
            >
              <div className="flex items-center gap-3 mb-2">
                <Icon className={`w-5 h-5 ${item.color}`} />
                <span className="text-xs text-gray-600 font-medium">{item.label}</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">{item.value}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

