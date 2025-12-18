import { useState } from 'react'
import { Canvas } from './Canvas'
import type { GameState } from '../hooks/useGameState'

interface WindowProps {
  title: string
  gameState: GameState
  onStart: () => void
  onStop: () => void
  onReset: () => void
}

// THE BLUE SCREEN OF DEATH COMPONENT
function BSOD({ onReset }: { onReset: () => void }) {
  return (
    <div 
      onClick={onReset}
      className="absolute inset-0 bg-[#0000AA] text-white font-mono p-8 z-50 flex flex-col items-center justify-center text-center cursor-pointer font-bold select-none"
    >
      <div className="bg-[#AAAAAA] text-[#0000AA] px-4 py-1 mb-8 inline-block font-extrabold text-lg">
        Windows
      </div>
      <p className="mb-8 text-sm leading-relaxed max-w-md">
        A fatal exception 0E has occurred at 0028:C0011E36 in VXD VMM(01) + 00010E36. The current application will be terminated.
      </p>
      <ul className="text-left text-sm space-y-2 mb-8 list-disc pl-8">
        <li>Press any key to terminate the current application.</li>
        <li>Press CTRL+ALT+DEL to restart your computer. You will lose any unsaved information in all applications.</li>
      </ul>
      <p className="animate-pulse mt-8 text-sm">Press any key to continue _</p>
    </div>
  )
}

export function Window({ title, gameState, onStart, onStop, onReset }: WindowProps) {
  const [debugMode, setDebugMode] = useState(false)
  
  return (
    <div className="bg-win95-gray shadow-win95-out relative">
      {/* Title Bar */}
      <div className="flex items-center justify-between px-1 py-0.5 bg-gradient-to-r from-[#000080] to-win95-teal">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 flex items-center justify-center">
            <span className="text-neon-pink text-xs neon-glow">▣</span>
          </div>
          <span className="text-white text-xs font-bold tracking-wider">
            {title}
          </span>
        </div>
        <div className="flex gap-0.5">
          <button className="win95-btn !min-w-0 !p-0 w-4 h-4 flex items-center justify-center text-[10px]">_</button>
          <button className="win95-btn !min-w-0 !p-0 w-4 h-4 flex items-center justify-center text-[10px]">□</button>
          <button className="win95-btn !min-w-0 !p-0 w-4 h-4 flex items-center justify-center text-[10px]">×</button>
        </div>
      </div>
      
      {/* Menu Bar */}
      <div className="flex gap-4 px-2 py-1 bg-win95-gray border-b border-gray-400 text-xs">
        {['File', 'Edit', 'View', 'Help'].map(m => (
            <span key={m} className="hover:bg-[#000080] hover:text-white px-1 cursor-pointer">{m}</span>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex gap-2 px-2 py-1 bg-win95-gray border-b border-gray-400">
        <button 
          className="win95-btn text-xs"
          onClick={gameState.isRunning ? onStop : onStart}
          disabled={gameState.isGameOver}
        >
          {gameState.isRunning ? '⏹ Stop' : '▶ Start'}
        </button>
        <button className="win95-btn text-xs" onClick={onReset}>
          🔄 Reset
        </button>
        <div className="w-px h-5 bg-gray-400 mx-1" />
        <button 
          className={`win95-btn text-xs ${debugMode ? 'shadow-win95-in' : ''}`}
          onClick={() => setDebugMode(!debugMode)}
        >
          {debugMode ? '🔓 LOGIC ON' : '🔒 SHOW LOGIC'}
        </button>
        <div className="w-px h-5 bg-gray-400 mx-1" />
        <span className="text-xs self-center">WASD/Arrows to move</span>
      </div>
      
      {/* Content Area with BSOD Overlay */}
      <div className="p-2 bg-win95-gray relative">
        <div className="shadow-win95-in bg-black p-1 relative">
          <Canvas width={600} height={600} gameState={gameState} debugMode={debugMode} />
          
          {/* THE BSOD OVERLAY TRIGGER */}
          {gameState.isGameOver && <BSOD onReset={onReset} />}
          
        </div>
      </div>

      {/* Metrics Panel */}
      <div className="flex gap-4 px-2 py-1 bg-win95-gray border-t border-white text-xs">
        <div className="shadow-win95-in px-2 py-1 flex items-center gap-2">
          <span className="w-3 h-3 bg-[#ff2a6d] inline-block"></span>
          <span>A* Enemy: {gameState.enemies[0].nodesVisited} nodes</span>
        </div>
        <div className="shadow-win95-in px-2 py-1 flex items-center gap-2">
          <span className="w-3 h-3 bg-[#00ffff] inline-block"></span>
          <span>Dijkstra Enemy: {gameState.enemies[1].nodesVisited} nodes</span>
        </div>
      </div>
      
      {/* Status Bar */}
      <div className="flex items-center px-2 py-1 bg-win95-gray border-t border-white text-xs">
        <div className="shadow-win95-in px-2 py-0.5 flex-1 flex justify-between">
          <span>
            {gameState.isGameOver 
              ? <span className="text-red-600 font-bold blink">FATAL ERROR</span>
              : gameState.isRunning 
                ? <span className="text-green-600">Running...</span> 
                : <span className="text-neon-pink">Ready</span>
            }
          </span>
          <span className="text-gray-600">| Grid: 20x20 | Player: ({gameState.player.x}, {gameState.player.y})</span>
        </div>
      </div>
    </div>
  )
}