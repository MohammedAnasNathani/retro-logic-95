import { useState, useCallback, useEffect, useRef } from 'react'
import { aStar, dijkstra } from '../algorithms/pathfinding'
import type { Point, PathResult } from '../algorithms/pathfinding'

export const GRID_SIZE = 20
export const CELL_SIZE = 30

export interface Enemy {
  position: Point
  algorithm: 'aStar' | 'dijkstra'
  color: string
  path: Point[]
  nodesVisited: number
}

export interface GameState {
  grid: number[][]
  player: Point
  enemies: Enemy[]
  isRunning: boolean
  isGameOver: boolean // <--- ADDED THIS
}

function generateMaze(): number[][] {
  const grid: number[][] = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(0))
  for (let y = 0; y < GRID_SIZE; y++) {
    for (let x = 0; x < GRID_SIZE; x++) {
      if (Math.random() < 0.25) grid[y][x] = 1
    }
  }
  grid[10][10] = 0; grid[0][0] = 0; grid[19][19] = 0;
  for (let i = 0; i < 3; i++) {
    grid[10][10 + i] = 0; grid[10][10 - i] = 0; grid[10 + i][10] = 0; grid[10 - i][10] = 0;
    grid[i][0] = 0; grid[0][i] = 0; grid[19 - i][19] = 0; grid[19][19 - i] = 0;
  }
  return grid
}

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>(() => ({
    grid: generateMaze(),
    player: { x: 10, y: 10 },
    enemies: [
      { position: { x: 0, y: 0 }, algorithm: 'aStar', color: '#ff2a6d', path: [], nodesVisited: 0 },
      { position: { x: 19, y: 19 }, algorithm: 'dijkstra', color: '#00ffff', path: [], nodesVisited: 0 },
    ],
    isRunning: false,
    isGameOver: false, // <--- INIT
  }))

  const gameLoopRef = useRef<number | null>(null)

  const updatePaths = useCallback((state: GameState): Enemy[] => {
    return state.enemies.map(enemy => {
      const pathfinder = enemy.algorithm === 'aStar' ? aStar : dijkstra
      const result: PathResult = pathfinder(enemy.position, state.player, state.grid)
      return { ...enemy, path: result.path, nodesVisited: result.nodesVisited }
    })
  }, [])

  const moveEnemies = useCallback(() => {
    setGameState(prev => {
      if (prev.isGameOver) return prev; // Stop if game over

      const newEnemies = prev.enemies.map(enemy => {
        if (enemy.path.length > 1) {
          return { ...enemy, position: enemy.path[1] }
        }
        return enemy
      })

      // CHECK COLLISION
      const collision = newEnemies.some(e => e.position.x === prev.player.x && e.position.y === prev.player.y);

      if (collision) {
        return { ...prev, enemies: newEnemies, isRunning: false, isGameOver: true };
      }

      const updatedState = { ...prev, enemies: newEnemies }
      const enemiesWithPaths = updatePaths(updatedState)
      return { ...updatedState, enemies: enemiesWithPaths }
    })
  }, [updatePaths])

  const startGame = useCallback(() => {
    setGameState(prev => {
      if (prev.isGameOver) return prev;
      const enemiesWithPaths = updatePaths(prev)
      return { ...prev, isRunning: true, enemies: enemiesWithPaths }
    })
  }, [updatePaths])

  const stopGame = useCallback(() => {
    setGameState(prev => ({ ...prev, isRunning: false }))
  }, [])

  const resetGame = useCallback(() => {
    if (gameLoopRef.current) clearInterval(gameLoopRef.current)
    setGameState({
      grid: generateMaze(),
      player: { x: 10, y: 10 },
      enemies: [
        { position: { x: 0, y: 0 }, algorithm: 'aStar', color: '#ff2a6d', path: [], nodesVisited: 0 },
        { position: { x: 19, y: 19 }, algorithm: 'dijkstra', color: '#00ffff', path: [], nodesVisited: 0 },
      ],
      isRunning: false,
      isGameOver: false, //Reset
    })
  }, [])

  const movePlayer = useCallback((dx: number, dy: number) => {
    setGameState(prev => {
      if (prev.isGameOver || !prev.isRunning) return prev; // Lock movement on death

      const newX = prev.player.x + dx
      const newY = prev.player.y + dy
      
      if (newX >= 0 && newX < GRID_SIZE && newY >= 0 && newY < GRID_SIZE && prev.grid[newY][newX] === 0) {
        const newState = { ...prev, player: { x: newX, y: newY } }
        
        // Check collision on player move too
        const collision = prev.enemies.some(e => e.position.x === newX && e.position.y === newY);
        if (collision) {
           return { ...newState, isRunning: false, isGameOver: true };
        }

        const enemiesWithPaths = updatePaths(newState)
        return { ...newState, enemies: enemiesWithPaths }
      }
      return prev
    })
  }, [updatePaths])

  useEffect(() => {
    if (gameState.isRunning && !gameState.isGameOver) {
      gameLoopRef.current = window.setInterval(moveEnemies, 200)
    } else if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current)
    }
    return () => { if (gameLoopRef.current) clearInterval(gameLoopRef.current) }
  }, [gameState.isRunning, gameState.isGameOver, moveEnemies])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState.isGameOver) return;
      switch (e.key) {
        case 'ArrowUp': case 'w': movePlayer(0, -1); break;
        case 'ArrowDown': case 's': movePlayer(0, 1); break;
        case 'ArrowLeft': case 'a': movePlayer(-1, 0); break;
        case 'ArrowRight': case 'd': movePlayer(1, 0); break;
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [movePlayer, gameState.isGameOver])

  return { gameState, startGame, stopGame, resetGame, movePlayer }
}