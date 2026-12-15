import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Heart, Target } from 'lucide-react';

const HIGH_SCORE_KEY = 'balloon-game-high-score';
const MAX_LIVES = 3;

const BALLOON_COLORS = [
    { body: '#35e0c1', highlight: '#a6f5e6' }, // sun (teal)
    { body: '#4f9dff', highlight: '#b9d9ff' }, // coral (blue)
    { body: '#7a57db', highlight: '#c7b6f5' }, // lavender (purple)
    { body: '#ca2f8c', highlight: '#f3a8d6' }, // fuchsia (pink)
    { body: '#57db96', highlight: '#b9f5d3' }, // mint (green)
    { body: '#f5c451', highlight: '#fbe4a6' }, // gold
];

// A single floating, poppable balloon
const Balloon = ({ balloon, onPop }) => {
    const { x, y, size, color, swayDuration, swayDelay } = balloon;

    return (
        <div
            className="absolute"
            style={{
                left: `${x}%`,
                bottom: `${y}px`,
                width: size,
                transform: 'translateX(-50%)',
                animation: `balloon-sway ${swayDuration}s ease-in-out ${swayDelay}s infinite`,
            }}
        >
            <motion.button
                type="button"
                aria-label="Pop balloon"
                className="block cursor-crosshair touch-none select-none"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.08 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                onPointerDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onPop(balloon.id);
                }}
            >
                <svg width={size} height={size * 1.3} viewBox="0 0 100 130" className="drop-shadow-lg pointer-events-none">
                    <defs>
                        <radialGradient id={`balloon-grad-${balloon.id}`} cx="35%" cy="28%" r="75%">
                            <stop offset="0%" stopColor={color.highlight} />
                            <stop offset="100%" stopColor={color.body} />
                        </radialGradient>
                    </defs>
                    <ellipse cx="50" cy="50" rx="48" ry="55" fill={`url(#balloon-grad-${balloon.id})`} />
                    <polygon points="42,101 58,101 50,113" fill={color.body} />
                    <line x1="50" y1="113" x2="50" y2="129" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
                </svg>
            </motion.button>
        </div>
    );
};

// A frozen burst animation left behind when a balloon is popped
const PopBurst = ({ pop }) => {
    const { x, y, size, color } = pop;
    const particles = Array.from({ length: 6 });

    return (
        <div
            className="absolute pointer-events-none"
            style={{ left: `${x}%`, bottom: `${y}px`, transform: 'translateX(-50%)' }}
        >
            <motion.div
                className="rounded-full"
                style={{ width: size, height: size, background: color.body, marginLeft: -size / 2, marginTop: -size / 2 }}
                initial={{ scale: 1, opacity: 0.9 }}
                animate={{ scale: 1.7, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
            />
            {particles.map((_, i) => {
                const angle = (i / particles.length) * Math.PI * 2;
                return (
                    <motion.span
                        key={i}
                        className="absolute rounded-full"
                        style={{ width: 6, height: 6, background: color.highlight, left: 0, top: 0 }}
                        initial={{ x: 0, y: 0, opacity: 1 }}
                        animate={{ x: Math.cos(angle) * size * 0.9, y: Math.sin(angle) * size * 0.9, opacity: 0 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                    />
                );
            })}
        </div>
    );
};

const BalloonGame = () => {
    const [score, setScore] = useState(0);
    const [lives, setLives] = useState(MAX_LIVES);
    const [gameStarted, setGameStarted] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [balloons, setBalloons] = useState([]);
    const [pops, setPops] = useState([]);

    const [highScore, setHighScore] = useState(() => {
        try {
            const stored = window.localStorage.getItem(HIGH_SCORE_KEY);
            return stored ? parseInt(stored, 10) : 0;
        } catch (error) {
            console.error('Failed to load high score:', error);
            return 0;
        }
    });

    const containerRef = useRef(null);
    const spawnAnimRef = useRef(null);
    const lastSpawnTime = useRef(Date.now());
    const idCounter = useRef(0);

    // Save high score
    useEffect(() => {
        try {
            window.localStorage.setItem(HIGH_SCORE_KEY, highScore.toString());
        } catch (error) {
            console.error('Failed to save high score:', error);
        }
    }, [highScore]);

    // End the game once lives run out
    useEffect(() => {
        if (gameStarted && !gameOver && lives <= 0) {
            setGameOver(true);
            setScore((s) => {
                setHighScore((h) => (s > h ? s : h));
                return s;
            });
        }
    }, [lives, gameStarted, gameOver]);

    // Spawn balloons over time, faster as the score climbs
    useEffect(() => {
        if (!gameStarted || gameOver) return;

        const checkSpawn = () => {
            const now = Date.now();
            const spawnDelay = Math.max(1400 - score * 12, 500);

            if (now - lastSpawnTime.current >= spawnDelay) {
                const color = BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)];
                idCounter.current += 1;
                const size = 40 + Math.random() * 26;
                const speed = 1.3 + Math.min(score * 0.02, 2) + Math.random() * 0.6;

                setBalloons((prev) => [
                    ...prev,
                    {
                        id: idCounter.current,
                        x: 10 + Math.random() * 80,
                        y: -size,
                        size,
                        speed,
                        color,
                        swayDuration: 2 + Math.random() * 2,
                        swayDelay: Math.random() * 2,
                    },
                ]);
                lastSpawnTime.current = now;
            }

            spawnAnimRef.current = requestAnimationFrame(checkSpawn);
        };

        spawnAnimRef.current = requestAnimationFrame(checkSpawn);
        return () => {
            if (spawnAnimRef.current) cancelAnimationFrame(spawnAnimRef.current);
        };
    }, [gameStarted, gameOver, score]);

    // Move balloons upward; any that escape off the top cost a life
    useEffect(() => {
        if (!gameStarted || gameOver) return;

        const interval = setInterval(() => {
            const maxY = (containerRef.current?.clientHeight || 400) + 60;
            let missed = 0;

            setBalloons((prev) => {
                const next = [];
                for (const balloon of prev) {
                    const newY = balloon.y + balloon.speed;
                    if (newY > maxY) {
                        missed += 1;
                    } else {
                        next.push({ ...balloon, y: newY });
                    }
                }
                return next;
            });

            if (missed > 0) {
                setLives((l) => Math.max(l - missed, 0));
            }
        }, 16);

        return () => clearInterval(interval);
    }, [gameStarted, gameOver]);

    const popBalloon = (id) => {
        setBalloons((prev) => {
            const target = prev.find((b) => b.id === id);
            if (!target) return prev;

            setPops((p) => [...p, target]);
            setTimeout(() => {
                setPops((p) => p.filter((x) => x.id !== target.id));
            }, 400);

            return prev.filter((b) => b.id !== id);
        });
        setScore((s) => s + 1);
    };

    const startGame = () => setGameStarted(true);

    const restartGame = () => {
        if (spawnAnimRef.current) cancelAnimationFrame(spawnAnimRef.current);
        setScore(0);
        setLives(MAX_LIVES);
        setBalloons([]);
        setPops([]);
        lastSpawnTime.current = Date.now();
        setGameOver(false);
        setGameStarted(true);
    };

    return (
        <div
            ref={containerRef}
            className="relative w-full h-full overflow-hidden rounded-2xl select-none"
            style={{ background: 'linear-gradient(to bottom, #06091f, #1f1e39 55%, #282b4b)' }}
        >
            {/* Ambient glow */}
            <div className="absolute -left-10 -top-10 w-40 h-40 bg-lavender opacity-20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -right-10 bottom-0 w-40 h-40 bg-sun opacity-20 rounded-full blur-3xl pointer-events-none" />

            {/* Start Screen */}
            {!gameStarted && (
                <div
                    className="absolute inset-0 bg-black/90 z-40 flex items-center justify-center cursor-pointer px-4"
                    onClick={startGame}
                >
                    <div className="text-white text-center">
                        <Target className="mx-auto mb-3 w-10 h-10 text-sun" />
                        <h1 className="text-3xl sm:text-5xl font-medium">POP THE BALLOONS!</h1>
                        <div className="text-sm mt-4 sm:mt-0 sm:absolute sm:bottom-6 sm:left-1/2 sm:-translate-x-1/2 text-subtext opacity-70">
                            Tap or click each balloon before it flies away
                        </div>
                    </div>
                </div>
            )}

            {/* Game Over Screen */}
            {gameOver && (
                <div
                    className="absolute inset-0 bg-black/80 z-40 flex items-center justify-center cursor-pointer"
                    onClick={restartGame}
                >
                    <div className="text-white text-center">
                        <h1 className="text-4xl sm:text-5xl font-medium">GAME OVER</h1>
                        <p className="text-subtext">
                            {score > highScore ? 'New Highscore:' : 'Score:'} {score}
                        </p>
                        {score <= highScore && <p className="text-subtext">Highscore: {highScore}</p>}
                        <div className="text-sm absolute bottom-6 left-1/2 -translate-x-1/2 text-subtext opacity-70">
                            Tap to play again
                        </div>
                    </div>
                </div>
            )}

            {/* Balloons */}
            {balloons.map((balloon) => (
                <Balloon key={balloon.id} balloon={balloon} onPop={popBalloon} />
            ))}

            {/* Pop bursts */}
            {pops.map((pop) => (
                <PopBurst key={pop.id} pop={pop} />
            ))}

            {/* Lives */}
            <div className="absolute top-2 left-4 flex gap-1 z-10">
                {Array.from({ length: MAX_LIVES }).map((_, i) => (
                    <Heart
                        key={i}
                        className={`w-4 h-4 sm:w-5 sm:h-5 ${i < lives ? 'text-fuchsia fill-fuchsia' : 'text-white/20'}`}
                    />
                ))}
            </div>

            {/* Score */}
            <div className="absolute top-2 right-4 flex flex-col items-center z-10">
                <h3 className="text-heading">{score}</h3>
                <p className="text-white text-sm font-mono">HI {highScore}</p>
            </div>

            {/* Instructions */}
            <div className="absolute bottom-4 left-4 text-white text-xs font-mono opacity-70 z-10">
                Tap balloons to pop them
            </div>
        </div>
    );
};

export default BalloonGame;
