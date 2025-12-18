import { useState, useEffect } from 'react'

export function Taskbar() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
  }

  return (
    <div className="absolute bottom-0 left-0 right-0 h-8 bg-win95-gray shadow-win95-out flex items-center px-1">
      {/* Start Button */}
      <button className="win95-btn flex items-center gap-1 h-6 !px-2">
        <span className="text-neon-pink font-bold neon-glow">⊞</span>
        <span className="font-bold text-xs">Start</span>
      </button>
      
      {/* Quick Launch Divider */}
      <div className="w-px h-5 bg-gray-400 mx-2" />
      
      {/* Active Window */}
      <button className="win95-btn h-6 flex-shrink-0 shadow-win95-in !min-w-[200px] text-left !px-2">
        <span className="text-xs truncate">📊 ALGORITHM_VISUALIZER.EXE</span>
      </button>
      
      {/* Spacer */}
      <div className="flex-1" />
      
      {/* System Tray */}
      <div className="shadow-win95-in flex items-center gap-2 px-2 h-6">
        <span className="text-neon-pink text-xs">🔊</span>
        <span className="text-xs">{formatTime(time)}</span>
      </div>
    </div>
  )
}
