import { useState, useEffect } from 'react'
import type { GameState } from '../hooks/useGameState'

interface DebugDashboardProps {
  gameState: GameState
}

export function DebugDashboard({ gameState }: DebugDashboardProps) {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 100)
    return () => clearInterval(interval)
  }, [])

  const aStarEnemy = gameState.enemies[0]
  const dijkstraEnemy = gameState.enemies[1]
  const efficiency = dijkstraEnemy.nodesVisited > 0 
    ? ((1 - aStarEnemy.nodesVisited / dijkstraEnemy.nodesVisited) * 100).toFixed(1)
    : '0.0'

  return (
    <div className="bg-win95-gray shadow-win95-out w-64">
      {/* Title Bar */}
      <div className="flex items-center justify-between px-1 py-0.5 bg-gradient-to-r from-[#000080] to-win95-teal">
        <div className="flex items-center gap-2">
          <span className="text-neon-pink text-xs neon-glow">◈</span>
          <span className="text-white text-xs font-bold tracking-wider">
            ANALYSIS_CONSOLE.EXE
          </span>
        </div>
        <div className="flex gap-0.5">
          <button className="win95-btn !min-w-0 !p-0 w-4 h-4 flex items-center justify-center text-[10px]">×</button>
        </div>
      </div>

      {/* Content */}
      <div className="p-2 space-y-2">
        {/* Header */}
        <div className="shadow-win95-in bg-black p-2 text-center">
          <span className="text-neon-pink text-xs font-mono neon-glow">
            ▓▓ PATHFINDING METRICS ▓▓
          </span>
        </div>

        {/* A* Section */}
        <div className="shadow-win95-in bg-black p-2">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-[#ff2a6d] shadow-[0_0_8px_#ff2a6d]"></div>
            <span className="text-[#ff2a6d] text-xs font-mono font-bold">A* ALGORITHM</span>
          </div>
          <div className="space-y-1 font-mono text-[10px]">
            <div className="flex justify-between">
              <span className="text-gray-500">NODES_SEARCHED:</span>
              <span className="text-[#ff2a6d] neon-glow">{aStarEnemy.nodesVisited.toString().padStart(4, '0')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">PATH_LENGTH:</span>
              <span className="text-[#ff2a6d]">{aStarEnemy.path.length.toString().padStart(4, '0')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">POSITION:</span>
              <span className="text-[#ff2a6d]">[{aStarEnemy.position.x},{aStarEnemy.position.y}]</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">HEURISTIC:</span>
              <span className="text-green-400">MANHATTAN</span>
            </div>
          </div>
        </div>

        {/* Dijkstra Section */}
        <div className="shadow-win95-in bg-black p-2">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-[#00ffff] shadow-[0_0_8px_#00ffff]"></div>
            <span className="text-[#00ffff] text-xs font-mono font-bold">DIJKSTRA ALGORITHM</span>
          </div>
          <div className="space-y-1 font-mono text-[10px]">
            <div className="flex justify-between">
              <span className="text-gray-500">NODES_SEARCHED:</span>
              <span className="text-[#00ffff]" style={{textShadow: '0 0 5px #00ffff'}}>{dijkstraEnemy.nodesVisited.toString().padStart(4, '0')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">PATH_LENGTH:</span>
              <span className="text-[#00ffff]">{dijkstraEnemy.path.length.toString().padStart(4, '0')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">POSITION:</span>
              <span className="text-[#00ffff]">[{dijkstraEnemy.position.x},{dijkstraEnemy.position.y}]</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">HEURISTIC:</span>
              <span className="text-yellow-400">NONE</span>
            </div>
          </div>
        </div>

        {/* Comparison */}
        <div className="shadow-win95-in bg-black p-2">
          <div className="text-center mb-2">
            <span className="text-green-400 text-xs font-mono">◆ EFFICIENCY ANALYSIS ◆</span>
          </div>
          <div className="space-y-1 font-mono text-[10px]">
            <div className="flex justify-between">
              <span className="text-gray-500">A*_ADVANTAGE:</span>
              <span className={`${Number(efficiency) > 0 ? 'text-green-400' : 'text-red-400'}`}>
                {Number(efficiency) > 0 ? '+' : ''}{efficiency}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">TARGET:</span>
              <span className="text-green-400">[{gameState.player.x},{gameState.player.y}]</span>
            </div>
          </div>
          {/* Progress bar */}
          <div className="mt-2">
            <div className="text-gray-500 text-[10px] font-mono mb-1">NODE_RATIO:</div>
            <div className="h-2 bg-gray-800 shadow-win95-in flex">
              <div 
                className="h-full bg-[#ff2a6d]" 
                style={{ 
                  width: `${dijkstraEnemy.nodesVisited > 0 ? (aStarEnemy.nodesVisited / dijkstraEnemy.nodesVisited) * 100 : 50}%`,
                  boxShadow: '0 0 5px #ff2a6d'
                }}
              />
              <div 
                className="h-full bg-[#00ffff] flex-1"
                style={{ boxShadow: '0 0 5px #00ffff' }}
              />
            </div>
            <div className="flex justify-between text-[8px] font-mono mt-0.5">
              <span className="text-[#ff2a6d]">A*</span>
              <span className="text-[#00ffff]">DIJKSTRA</span>
            </div>
          </div>
        </div>

        {/* System Status */}
        <div className="shadow-win95-in bg-black p-2">
          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-[10px] font-mono">SYS_STATUS:</span>
            <span className={`text-[10px] font-mono ${gameState.isRunning ? 'text-green-400' : 'text-yellow-400'}`}>
              {gameState.isRunning ? '● TRACKING' : '○ STANDBY'}
            </span>
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-gray-500 text-[10px] font-mono">TICK:</span>
            <span className="text-neon-pink text-[10px] font-mono">{tick.toString(16).toUpperCase().padStart(6, '0')}</span>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="px-2 py-1 bg-win95-gray border-t border-white">
        <div className="shadow-win95-in px-2 py-0.5">
          <span className="text-[10px] text-gray-600 font-mono">
            GRID: 20x20 | WALLS: ~25%
          </span>
        </div>
      </div>
    </div>
  )
}
