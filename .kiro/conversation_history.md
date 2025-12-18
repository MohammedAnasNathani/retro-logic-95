# Kiro Session Log - Week 4: Retro Revival

## Project: Retro-Logic 95
**Goal:** Build a Retro Win95 Dashboard visualizing Complex AI Pathfinding.

### 1. Vibe Coding Mode (Concept & UI)
**User Prompt:** 
> "Kiro, I need to complete the Week 4 challenge. Generate a React application structure. The theme is 'Windows 95 meets Cyberpunk'. I need a main dashboard layout with a teal background, gray bevelled windows, and a central canvas for the game. Use Tailwind CSS."

**Kiro Action:**
> - Scaffolding React + TypeScript project.
> - Generating `tailwind.config.js` with custom `win95` color palette.
> - creating `Layout.tsx` with Retro CSS shadows.

### 2. Agent Steering Mode (Complex Logic)
**User Prompt:**
> "I need to implement the 'Complex Logic' requirement. Create a pathfinding algorithm system. I want one enemy to use A* (A-Star) with Manhattan heuristic, and another to use Dijkstra. They need to return the full path of nodes so I can visualize the 'thinking' process."

**Kiro Action:**
> - Created `src/algorithms/pathfinding.ts`.
> - Implemented Priority Queue logic for A*.
> - Implemented Breadth-First Search for Dijkstra.
> - Added `nodesExplored` counter to metrics.

### 3. Debugging & Visualization
**User Prompt:**
> "The game loop is stuttering. Move the calculation logic to a simplified loop and help me visualize the paths. I want to see a line drawn on the canvas showing where the AI is planning to go."

**Kiro Action:**
> - Optimized `useEffect` hooks in `App.tsx`.
> - Added `debugMode` state.
> - Implemented the `ctx.lineTo` rendering loop to draw the Neon Pink and Cyan lines.
