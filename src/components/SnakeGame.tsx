import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GRID_SIZE, INITIAL_SPEED, MIN_SPEED, SPEED_INCREMENT } from '../constants';
import { Direction, Point, GameState } from '../types';
import { Crosshair, Zap, Play, Square } from 'lucide-react';

const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];

const getRandomFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      break;
    }
  }
  return newFood;
};

export const SnakeGame: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    snake: INITIAL_SNAKE,
    food: getRandomFood(INITIAL_SNAKE),
    direction: "UP",
    score: 0,
    isGameOver: false,
  });
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const moveSnake = useCallback(() => {
    if (gameState.isGameOver || isPaused) return;

    setGameState(prev => {
      const head = prev.snake[0];
      const newHead = { ...head };

      switch (prev.direction) {
        case "UP": newHead.y -= 1; break;
        case "DOWN": newHead.y += 1; break;
        case "LEFT": newHead.x -= 1; break;
        case "RIGHT": newHead.x += 1; break;
      }

      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setIsPaused(true);
        return { ...prev, isGameOver: true };
      }

      if (prev.snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsPaused(true);
        return { ...prev, isGameOver: true };
      }

      const newSnake = [newHead, ...prev.snake];
      
      if (head.x === prev.food.x && head.y === prev.food.y) {
        setSpeed(s => Math.max(MIN_SPEED, s - SPEED_INCREMENT));
        return {
          ...prev,
          snake: newSnake,
          food: getRandomFood(newSnake),
          score: prev.score + 10,
        };
      }

      newSnake.pop();
      return { ...prev, snake: newSnake };
    });
  }, [gameState.isGameOver, isPaused]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setGameState(prev => {
        switch (e.key) {
          case "ArrowUp": if (prev.direction !== "DOWN") return { ...prev, direction: "UP" }; break;
          case "ArrowDown": if (prev.direction !== "UP") return { ...prev, direction: "DOWN" }; break;
          case "ArrowLeft": if (prev.direction !== "RIGHT") return { ...prev, direction: "LEFT" }; break;
          case "ArrowRight": if (prev.direction !== "LEFT") return { ...prev, direction: "RIGHT" }; break;
        }
        return prev;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isPaused && !gameState.isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => { if (gameLoopRef.current) clearInterval(gameLoopRef.current); };
  }, [moveSnake, isPaused, speed, gameState.isGameOver]);

  const resetGame = () => {
    setGameState({
      snake: INITIAL_SNAKE,
      food: getRandomFood(INITIAL_SNAKE),
      direction: "UP",
      score: 0,
      isGameOver: false,
    });
    setSpeed(INITIAL_SPEED);
    setIsPaused(false);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-black border-2 border-cyan-glow/50 relative overflow-hidden">
      {/* CORNER ACCENTS */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-magenta-glow" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-magenta-glow" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-magenta-glow" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-magenta-glow" />

      <div className="flex justify-between w-full items-center px-2 relative z-10">
        <div className="flex items-center gap-2 text-magenta-glow font-bold italic tracking-tighter">
          <Crosshair size={14} className="animate-spin-slow" />
          <span className="text-2xl">[SCORE_{gameState.score.toString().padStart(4, '0')}]</span>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => setIsPaused(!isPaused)}
            disabled={gameState.isGameOver}
            className="p-1 text-cyan-glow hover:text-white transition-colors disabled:opacity-10 glitch-hover"
          >
            {isPaused ? <Play size={20} fill="currentColor" /> : <Zap size={20} fill="currentColor" />}
          </button>
          <button
            onClick={resetGame}
            className="p-1 text-magenta-glow hover:text-white transition-colors glitch-hover"
          >
            <Square size={20} fill="currentColor" />
          </button>
        </div>
      </div>

      <div 
        className="relative bg-[#050505] border border-cyan-glow/20 overflow-hidden"
        style={{ 
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: '380px',
          height: '380px',
        }}
      >
        {/* INTERFERENCE GRID */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{
          backgroundImage: 'linear-gradient(to right, #00ffff 1px, transparent 1px), linear-gradient(to bottom, #00ffff 1px, transparent 1px)',
          backgroundSize: `${100 / GRID_SIZE}% ${100 / GRID_SIZE}%`
        }} />

        {/* Snake Segments */}
        {gameState.snake.map((segment, index) => (
          <div
            key={`${index}-${segment.x}-${segment.y}`}
            className={`absolute border-[1px] border-black ${index === 0 ? 'bg-cyan-glow shadow-[0_0_8px_#00ffff]' : 'bg-cyan-glow/40'}`}
            style={{
              width: `${100 / GRID_SIZE + 0.1}%`,
              height: `${100 / GRID_SIZE + 0.1}%`,
              left: `${(segment.x * 100) / GRID_SIZE}%`,
              top: `${(segment.y * 100) / GRID_SIZE}%`,
              zIndex: gameState.snake.length - index,
            }}
          />
        ))}

        {/* Food: Glitching Box */}
        <motion.div
          animate={{ 
            opacity: [1, 0.5, 0.8, 1],
            x: [0, -1, 1, 0],
            scale: [1, 1.1, 0.9, 1]
          }}
          transition={{ repeat: Infinity, duration: 0.15 }}
          className="absolute bg-magenta-glow shadow-[0_0_12px_#ff00ff]"
          style={{
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            left: `${(gameState.food.x * 100) / GRID_SIZE}%`,
            top: `${(gameState.food.y * 100) / GRID_SIZE}%`,
          }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {gameState.isGameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-magenta-glow/90 flex flex-col items-center justify-center z-50 p-6 text-center text-black"
            >
              <h2 className="text-6xl font-black italic tracking-tighter mb-4 animate-[glitch_0.1s_infinite]">SYSTEM_HALT</h2>
              <p className="text-xl font-bold mb-8 uppercase tracking-[0.2em]">VECTOR_COLLISION: {gameState.score}</p>
              <button
                onClick={resetGame}
                className="px-10 py-2 border-4 border-black font-black uppercase text-2xl hover:bg-black hover:text-magenta-glow transition-all active:scale-95"
              >
                REBOOT_CORE
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isPaused && !gameState.isGameOver && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-40"
            >
              <div className="border-2 border-cyan-glow p-8 text-center bg-cyan-glow/5">
                <div className="text-4xl font-black mb-4 animate-pulse">AWAITING_INPUT</div>
                <button
                  onClick={() => setIsPaused(false)}
                  className="flex flex-col items-center gap-4 group"
                >
                  <div className="w-16 h-16 border-2 border-cyan-glow flex items-center justify-center text-cyan-glow group-hover:bg-cyan-glow group-hover:text-black transition-all">
                    <Play size={32} className="ml-1" fill="currentColor" />
                  </div>
                  <span className="text-[10px] tracking-[0.4em] text-cyan-glow opacity-50 uppercase">Engage Neural Link</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full h-1 bg-cyan-glow/10 mt-2 relative overflow-hidden">
        <motion.div 
          animate={{ x: ["-100%", "400%"] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="absolute top-0 left-0 w-1/4 h-full bg-magenta-glow blur-[2px]"
        />
      </div>
    </div>
  );
};
