import { useState, useEffect } from 'react'
import { Bell, Activity, HelpCircle, Settings, Clock } from 'lucide-react'

export default function Taskbar() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 h-12 bg-gradient-to-b from-gray-300 to-gray-400 border-t-2 border-gray-500 z-50 flex items-center justify-between px-2 shadow-lg">
      {/* Start Button */}
      <button className="xp-button px-4 h-9 flex items-center gap-2 font-semibold text-gray-900 hover:from-gray-200 hover:to-gray-300">
        <div className="w-5 h-5 bg-gradient-to-br from-bv-blue-400 to-bv-blue-500 rounded-xp border border-bv-blue-500 flex items-center justify-center">
          <span className="text-white text-xs font-bold">BV</span>
        </div>
        <span>Start</span>
      </button>

      {/* Open Applications Area */}
      <div className="flex-1 mx-2 flex items-center gap-1">
        {/* Empty for now - can add open app buttons here */}
      </div>

      {/* System Tray */}
      <div className="flex items-center gap-1">
        <button className="w-8 h-8 flex items-center justify-center hover:bg-white/30 rounded transition-colors group relative">
          <Bell className="w-4 h-4 text-gray-700" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
        
        <button className="w-8 h-8 flex items-center justify-center hover:bg-white/30 rounded transition-colors">
          <Activity className="w-4 h-4 text-success" />
        </button>
        
        <button className="w-8 h-8 flex items-center justify-center hover:bg-white/30 rounded transition-colors">
          <HelpCircle className="w-4 h-4 text-gray-700" />
        </button>
        
        <button className="w-8 h-8 flex items-center justify-center hover:bg-white/30 rounded transition-colors">
          <Settings className="w-4 h-4 text-gray-700" />
        </button>
        
        <div className="xp-button px-3 h-8 flex items-center gap-2 text-sm font-medium text-gray-900">
          <Clock className="w-3.5 h-3.5 text-gray-700" />
          <span>{formatTime(currentTime)}</span>
        </div>
      </div>
    </div>
  )
}

