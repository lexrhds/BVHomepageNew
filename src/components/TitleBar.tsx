import { User, X, Minus, Square } from 'lucide-react'

interface TitleBarProps {
  userName: string;
}

export default function TitleBar({ userName }: TitleBarProps) {
  return (
    <div className="fixed top-0 left-0 right-0 h-12 bg-gradient-to-b from-bv-blue-400 to-bv-blue-500 z-50 flex items-center justify-between px-4 shadow-lg border-b border-bv-blue-500">
      <div className="flex items-center gap-3">
        <h1 className="text-white font-semibold text-lg">BuildVision OS</h1>
      </div>
      
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 px-3 py-1 bg-white/10 rounded-xp backdrop-blur-sm">
          <User className="w-4 h-4 text-white" />
          <span className="text-white text-sm font-medium">{userName}</span>
        </div>
        
        <div className="flex items-center gap-1">
          <button className="w-6 h-6 flex items-center justify-center hover:bg-white/20 rounded transition-colors">
            <Minus className="w-3 h-3 text-white" />
          </button>
          <button className="w-6 h-6 flex items-center justify-center hover:bg-white/20 rounded transition-colors">
            <Square className="w-3 h-3 text-white" />
          </button>
          <button className="w-6 h-6 flex items-center justify-center hover:bg-red-500 rounded transition-colors">
            <X className="w-3 h-3 text-white" />
          </button>
        </div>
      </div>
    </div>
  )
}

