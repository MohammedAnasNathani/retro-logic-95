export interface Point {
  x: number
  y: number
}

export interface PathResult {
  path: Point[]
  nodesVisited: number
}

interface Node {
  point: Point
  g: number
  h: number
  f: number
  parent: Node | null
}

function manhattanDistance(a: Point, b: Point): number {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y)
}

function getNeighbors(point: Point, grid: number[][]): Point[] {
  const directions = [
    { x: 0, y: -1 }, // up
    { x: 0, y: 1 },  // down
    { x: -1, y: 0 }, // left
    { x: 1, y: 0 },  // right
  ]
  
  const neighbors: Point[] = []
  const gridSize = grid.length

  for (const dir of directions) {
    const nx = point.x + dir.x
    const ny = point.y + dir.y
    
    if (nx >= 0 && nx < gridSize && ny >= 0 && ny < gridSize && grid[ny][nx] === 0) {
      neighbors.push({ x: nx, y: ny })
    }
  }
  
  return neighbors
}

function pointKey(p: Point): string {
  return `${p.x},${p.y}`
}

function reconstructPath(node: Node): Point[] {
  const path: Point[] = []
  let current: Node | null = node
  
  while (current) {
    path.unshift(current.point)
    current = current.parent
  }
  
  return path
}

export function aStar(start: Point, end: Point, grid: number[][]): PathResult {
  const openSet: Node[] = []
  const closedSet = new Set<string>()
  let nodesVisited = 0

  const startNode: Node = {
    point: start,
    g: 0,
    h: manhattanDistance(start, end),
    f: manhattanDistance(start, end),
    parent: null,
  }

  openSet.push(startNode)

  while (openSet.length > 0) {
    // Find node with lowest f score
    openSet.sort((a, b) => a.f - b.f)
    const current = openSet.shift()!
    nodesVisited++

    // Check if we reached the goal
    if (current.point.x === end.x && current.point.y === end.y) {
      return { path: reconstructPath(current), nodesVisited }
    }

    closedSet.add(pointKey(current.point))

    // Explore neighbors
    for (const neighbor of getNeighbors(current.point, grid)) {
      const neighborKey = pointKey(neighbor)
      
      if (closedSet.has(neighborKey)) continue

      const g = current.g + 1
      const h = manhattanDistance(neighbor, end)
      const f = g + h

      // Check if neighbor is already in open set with better score
      const existingIndex = openSet.findIndex(
        n => n.point.x === neighbor.x && n.point.y === neighbor.y
      )

      if (existingIndex !== -1) {
        if (g < openSet[existingIndex].g) {
          openSet[existingIndex].g = g
          openSet[existingIndex].f = f
          openSet[existingIndex].parent = current
        }
      } else {
        openSet.push({ point: neighbor, g, h, f, parent: current })
      }
    }
  }

  return { path: [], nodesVisited }
}

export function dijkstra(start: Point, end: Point, grid: number[][]): PathResult {
  const queue: Node[] = []
  const visited = new Set<string>()
  let nodesVisited = 0

  const startNode: Node = {
    point: start,
    g: 0,
    h: 0,
    f: 0,
    parent: null,
  }

  queue.push(startNode)

  while (queue.length > 0) {
    // Find node with lowest distance (g score)
    queue.sort((a, b) => a.g - b.g)
    const current = queue.shift()!
    const currentKey = pointKey(current.point)

    if (visited.has(currentKey)) continue
    visited.add(currentKey)
    nodesVisited++

    // Check if we reached the goal
    if (current.point.x === end.x && current.point.y === end.y) {
      return { path: reconstructPath(current), nodesVisited }
    }

    // Explore neighbors
    for (const neighbor of getNeighbors(current.point, grid)) {
      const neighborKey = pointKey(neighbor)
      
      if (visited.has(neighborKey)) continue

      const g = current.g + 1

      queue.push({ point: neighbor, g, h: 0, f: g, parent: current })
    }
  }

  return { path: [], nodesVisited }
}
