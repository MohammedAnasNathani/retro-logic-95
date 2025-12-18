import { Window } from './Window'
import { Taskbar } from './Taskbar'
import { DesktopIcons } from './DesktopIcons'
import { DebugDashboard } from './DebugDashboard'
import { useGameState } from '../hooks/useGameState'

export function Desktop() {
  const { gameState, startGame, stopGame, resetGame } = useGameState()

  return (
    <div className="relative w-screen h-screen bg-win95-teal overflow-hidden scanlines">
      {/* Cyberpunk grid overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 42, 109, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 42, 109, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
      
      <DesktopIcons />
      
      {/* Main Content Area */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-4">
        {/* Main Window */}
        <Window 
          title="ALGORITHM_VISUALIZER.EXE" 
          gameState={gameState}
          onStart={startGame}
          onStop={stopGame}
          onReset={resetGame}
        />
        
        {/* Debug Dashboard */}
        <DebugDashboard gameState={gameState} />
      </div>
      
      <Taskbar />
    </div>
  )
}
