import { Tool } from '../types'
import { 
  Calculator, 
  FileText, 
  Sparkles, 
  Ruler, 
  FileSpreadsheet,
  ClipboardList,
  FileCheck,
  RefreshCw,
  Volume2,
  FileEdit,
  CheckSquare,
  CreditCard,
  TrendingUp,
  BarChart3
} from 'lucide-react'

const iconMap: Record<string, any> = {
  'psychrometric-calculator': Calculator,
  'spec-writer': FileText,
  'ai-takeoff': Sparkles,
  'unit-converter': Ruler,
  'ai-scope-sheet-generator': FileSpreadsheet,
  'procurement-report': ClipboardList,
  'submittal-review': FileCheck,
  've-alternate-tool': RefreshCw,
  'sound-analyzer': Volume2,
  'proposal-maker': FileEdit,
  'submittal-approval-flow': CheckSquare,
  'credit-check-flow': CreditCard,
  'statistical-anomaly-detection': TrendingUp,
  'analytics-dashboard': BarChart3,
}

interface ToolCardProps {
  tool: Tool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const Icon = iconMap[tool.icon] || FileText

  return (
    <div className="group cursor-pointer">
      <div className="flex flex-col items-center p-6 bg-white rounded-xp border border-gray-300 shadow-xp hover:shadow-xp-hover transition-all duration-300 hover:-translate-y-1">
        <div className="w-16 h-16 mb-3 flex items-center justify-center bg-gradient-to-br from-bv-blue-100 to-bv-blue-300 rounded-xp border border-gray-300 shadow-xp-inset">
          <Icon className="w-8 h-8 text-bv-blue-500" />
        </div>
        <h3 className="text-sm font-semibold text-gray-900 mb-1 text-center">
          {tool.name}
        </h3>
        <p className="text-xs text-gray-600 text-center leading-relaxed">
          {tool.description}
        </p>
      </div>
    </div>
  )
}

