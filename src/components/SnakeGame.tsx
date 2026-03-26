import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 100; // Slightly faster for glitchy feel

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const directionRef = useRef(direction);
  const gameLoopRef = useRef<number | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && !isGameOver) {
        setIsPaused(p => !p);
        return;
      }

      if (isPaused || isGameOver) return;

      const currentDir = directionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaused, isGameOver]);

  useEffect(() => {
    if (isPaused || isGameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
          setIsGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const newScore = s + 10;
            setHighScore(hs => newScore > hs ? newScore : hs);
            return newScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    gameLoopRef.current = window.setInterval(moveSnake, SPEED);

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [food, isPaused, isGameOver, generateFood]);

  return (
    <div className="flex flex-col items-center w-full font-mono bg-black border-4 border-cyan-500 p-6 relative">
      <div className="absolute top-0 left-0 w-full h-full border-2 border-fuchsia-600 mix-blend-screen pointer-events-none transform translate-x-2 translate-y-2" />
      
      <div className="flex justify-between w-full mb-6 border-b-4 border-cyan-800 pb-4">
        <div className="text-cyan-400 text-2xl uppercase">
          MEM_ALLOC: <span className="text-fuchsia-500">{score}</span>
        </div>
        <div className="text-cyan-400 text-2xl uppercase">
          PEAK_MEM: <span className="text-fuchsia-500">{highScore}</span>
        </div>
      </div>

      <div className="relative border-4 border-fuchsia-600 bg-black" style={{ width: `${GRID_SIZE * 20}px`, height: `${GRID_SIZE * 20}px` }}>
        <div className="absolute inset-0 opacity-30 pointer-events-none"
             style={{
               backgroundImage: 'linear-gradient(#0ff 1px, transparent 1px), linear-gradient(90deg, #0ff 1px, transparent 1px)',
               backgroundSize: '20px 20px'
             }} />

        <div className="absolute bg-fuchsia-600 shadow-[0_0_10px_#f0f]"
             style={{ width: '20px', height: '20px', left: `${food.x * 20}px`, top: `${food.y * 20}px` }} />

        {snake.map((segment, index) => (
          <div key={`${segment.x}-${segment.y}-${index}`}
               className={`absolute ${index === 0 ? 'bg-white shadow-[0_0_10px_#fff]' : 'bg-cyan-400 shadow-[0_0_5px_#0ff]'}`}
               style={{ width: '20px', height: '20px', left: `${segment.x * 20}px`, top: `${segment.y * 20}px` }} />
        ))}

        {isGameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 border-4 border-fuchsia-600 m-4">
            <h2 className="text-fuchsia-500 text-5xl uppercase glitch-text mb-4" data-text="FATAL_ERROR">FATAL_ERROR</h2>
            <p className="text-cyan-400 text-2xl mb-8">SECTOR_CORRUPT: {score}</p>
            <button onClick={resetGame} className="border-4 border-cyan-400 bg-black text-cyan-400 px-6 py-2 text-2xl hover:bg-cyan-400 hover:text-black uppercase transition-none">
              REBOOT_SYSTEM
            </button>
          </div>
        )}

        {isPaused && !isGameOver && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-20">
            <h2 className="text-cyan-400 text-5xl uppercase glitch-text" data-text="SYSTEM_HALT">SYSTEM_HALT</h2>
          </div>
        )}
      </div>

      <div className="mt-8 text-cyan-600 text-xl uppercase text-center border-2 border-cyan-900 p-3 bg-cyan-900/20">
        INPUT: [W,A,S,D] OR [ARROWS] // INTERRUPT: [SPACE]
      </div>
    </div>
  );
}
