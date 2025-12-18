import { useRef, useEffect } from 'react'
import { GRID_SIZE, CELL_SIZE } from '../hooks/useGameState'
import type { GameState } from '../hooks/useGameState'

interface CanvasProps {
  width: number
  height: number
  gameState: GameState
  debugMode: boolean
}

export function Canvas({ width, height, gameState, debugMode }: CanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Clear canvas
    ctx.fillStyle = '#0a0a0a'
    ctx.fillRect(0, 0, width, height)

    // Draw grid
    ctx.strokeStyle = 'rgba(255, 42, 109, 0.15)'
    ctx.lineWidth = 1
    for (let x = 0; x <= GRID_SIZE; x++) {
      ctx.beginPath(); ctx.moveTo(x * CELL_SIZE, 0); ctx.lineTo(x * CELL_SIZE, height); ctx.stroke();
    }
    for (let y = 0; y <= GRID_SIZE; y++) {
      ctx.beginPath(); ctx.moveTo(0, y * CELL_SIZE); ctx.lineTo(width, y * CELL_SIZE); ctx.stroke();
    }

    // Draw walls
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        if (gameState.grid[y][x] === 1) {
          ctx.fillStyle = '#1a1a2e'
          ctx.fillRect(x * CELL_SIZE + 1, y * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2)
          ctx.strokeStyle = '#4a4a6a'
          ctx.strokeRect(x * CELL_SIZE + 1, y * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2)
        }
      }
    }

    // Draw enemy paths (only in debug mode)
    if (debugMode) {
      gameState.enemies.forEach(enemy => {
        if (enemy.path.length > 1) {
          // --- OFFSET LOGIC START ---
          // A* shifts Top-Left (-3), Dijkstra shifts Bottom-Right (+3)
          const offset = enemy.algorithm === 'aStar' ? -3 : 3;
          
          ctx.strokeStyle = enemy.color
          ctx.lineWidth = 3
          ctx.globalAlpha = 0.6
          ctx.beginPath()
          
          const startX = enemy.path[0].x * CELL_SIZE + CELL_SIZE / 2 + offset;
          const startY = enemy.path[0].y * CELL_SIZE + CELL_SIZE / 2 + offset;
          
          ctx.moveTo(startX, startY)
          
          for (let i = 1; i < enemy.path.length; i++) {
            const px = enemy.path[i].x * CELL_SIZE + CELL_SIZE / 2 + offset;
            const py = enemy.path[i].y * CELL_SIZE + CELL_SIZE / 2 + offset;
            ctx.lineTo(px, py)
          }
          ctx.stroke()
          
          // Draw small nodes on path
          enemy.path.forEach((point, idx) => {
            if (idx > 0 && idx < enemy.path.length - 1) {
               // Only draw every 3rd node to keep it clean
               if(idx % 2 === 0) {
                 ctx.fillStyle = enemy.color
                 ctx.beginPath()
                 ctx.arc(
                   point.x * CELL_SIZE + CELL_SIZE / 2 + offset,
                   point.y * CELL_SIZE + CELL_SIZE / 2 + offset,
                   2, 0, Math.PI * 2
                 )
                 ctx.fill()
               }
            }
          })
          ctx.globalAlpha = 1
        }
      })
    }

    // Draw player
    const playerX = gameState.player.x * CELL_SIZE
    const playerY = gameState.player.y * CELL_SIZE
    ctx.fillStyle = '#00ff00'
    ctx.shadowColor = '#00ff00'; ctx.shadowBlur = 10
    ctx.fillRect(playerX + 4, playerY + 4, CELL_SIZE - 8, CELL_SIZE - 8)
    ctx.shadowBlur = 0

    // Draw enemies
    gameState.enemies.forEach(enemy => {
      const ex = enemy.position.x * CELL_SIZE
      const ey = enemy.position.y * CELL_SIZE
      ctx.fillStyle = enemy.color
      ctx.shadowColor = enemy.color; ctx.shadowBlur = 10
      ctx.fillRect(ex + 4, ey + 4, CELL_SIZE - 8, CELL_SIZE - 8)
      ctx.shadowBlur = 0
    })

    // Corner Markers (Visual Polish)
    ctx.strokeStyle = '#ff2a6d'; ctx.lineWidth = 2
    ctx.beginPath(); ctx.moveTo(0, 15); ctx.lineTo(0,0); ctx.lineTo(15,0); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(width-15, 0); ctx.lineTo(width,0); ctx.lineTo(width,15); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(0, height-15); ctx.lineTo(0,height); ctx.lineTo(15,height); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(width-15, height); ctx.lineTo(width,height); ctx.lineTo(width,height-15); ctx.stroke()

  }, [width, height, gameState, debugMode])

  return <canvas ref={canvasRef} width={width} height={height} className="block neon-border" />
}