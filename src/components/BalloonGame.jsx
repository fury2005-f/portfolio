import { useState, useEffect, useRef } from 'react';
import { useMediaQuery } from 'react-responsive';
import { motion as Motion } from 'motion/react';
import { Heart, Target } from 'lucide-react';

const HIGH_SCORE_KEY = 'balloon-game-high-score';
const MAX_LIVES = 3;

const BALLOON_COLORS = [
    { body: 'var(--color-accent)', highlight: 'var(--color-ink)' },
    { body: 'var(--color-rule-2)', highlight: 'var(--color-accent)' },
    { body: 'var(--color-muted)', highlight: 'var(--color-ink)' },
];

// A single floating, poppable balloon
const Balloon = ({ balloon, onPop, reducedMotion }) => {
    const { x, y, size, color, swayDuration, swayDelay } = balloon;

    return (
        <div
            className="absolute bottom-0"
            style={{
                left: `${x}%`,
                translate: `0 ${-y}px`,
                width: size,
                transform: 'translateX(-50%)',
                animation: reducedMotion ? undefined : `balloon-sway ${swayDuration}s ease-in-out ${swayDelay}s infinite`,
            }}
        >
            <Motion.button
                type="button"
                aria-label="Pop balloon"
                className="block cursor-crosshair touch-none select-none rounded-pill active:opacity-80"
                initial={reducedMotion ? false : { scale: 0.85, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={reducedMotion ? undefined : { scale: 1.08 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                onClick={(event) => {
                    if (event.detail === 0) onPop(balloon.id);
                }}
                onPointerDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onPop(balloon.id);
                }}
            >
                <svg aria-hidden="true" width={size} height={size * 1.3} viewBox="0 0 100 130" className="pointer-events-none">
                    <defs>
                        <radialGradient id={`balloon-grad-${balloon.id}`} cx="35%" cy="28%" r="75%">
                            <stop offset="0%" stopColor={color.highlight} />
                            <stop offset="100%" stopColor={color.body} />
                        </radialGradient>
                    </defs>
                    <ellipse cx="50" cy="50" rx="48" ry="55" fill={`url(#balloon-grad-${balloon.id})`} />
                    <polygon points="42,101 58,101 50,113" fill={color.body} />
                    <line x1="50" y1="113" x2="50" y2="129" stroke="var(--color-ink)" strokeOpacity="0.45" strokeWidth="1.5" />
                </svg>
            </Motion.button>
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
            <Motion.div
                className="rounded-full"
                style={{ width: size, height: size, background: color.body, marginLeft: -size / 2, marginTop: -size / 2 }}
                initial={{ scale: 1, opacity: 0.9 }}
                animate={{ scale: 1.7, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
            />
            {particles.map((_, i) => {
                const angle = (i / particles.length) * Math.PI * 2;
                return (
                    <Motion.span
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
    const reducedMotion = useMediaQuery({ query: "(prefers-reduced-motion: reduce)" });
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
            className="relative size-full overflow-clip select-none text-ink bg-linear-to-b from-paper-2 to-paper-3"
        >
            {!gameStarted && (
                <button
                    type="button"
                    className="absolute inset-1 z-40 flex flex-col items-center justify-center gap-3 bg-paper-2 px-4 text-center cursor-pointer active:opacity-85"
                    onClick={startGame}
                >
                    <Target aria-hidden="true" className="size-10 text-accent" />
                    <span className="text-3xl sm:text-4xl font-medium text-balance">Pop the balloons!</span>
                    <span className="text-sm text-muted">Tap or click each balloon before it flies away</span>
                </button>
            )}

            {gameOver && (
                <button
                    type="button"
                    className="absolute inset-1 z-40 flex flex-col items-center justify-center gap-2 bg-paper-2 text-center cursor-pointer active:opacity-85"
                    onClick={restartGame}
                >
                    <span className="text-3xl sm:text-4xl font-medium">Game over</span>
                    <span className="text-ink-2">
                        {score > highScore ? 'New highscore:' : 'Score:'} {score}
                    </span>
                    {score <= highScore && <span className="text-ink-2">Highscore: {highScore}</span>}
                    <span className="mt-2 text-sm text-muted">Tap to play again</span>
                </button>
            )}

            {/* Balloons */}
            {!gameOver && balloons.map((balloon) => (
                <Balloon key={balloon.id} balloon={balloon} onPop={popBalloon} reducedMotion={reducedMotion} />
            ))}

            {/* Pop bursts */}
            {!reducedMotion && pops.map((pop) => (
                <PopBurst key={pop.id} pop={pop} />
            ))}

            <div hidden={!gameStarted || gameOver} className="pointer-events-none">
                {/* Lives */}
                <div role="img" aria-label={`${lives} lives remaining`} className="absolute top-2 left-4 flex gap-1 z-10">
                    {Array.from({ length: MAX_LIVES }).map((_, i) => (
                        <Heart aria-hidden="true"
                            key={i}
                            className={`w-4 h-4 sm:w-5 sm:h-5 ${i < lives ? 'text-accent fill-accent' : 'text-rule-2'}`}
                        />
                    ))}
                </div>

                {/* Score */}
                <div className="absolute top-2 right-4 flex flex-col items-center z-10">
                    <h3 className="text-2xl font-semibold tabular-nums">{score}</h3>
                    <p className="text-muted text-sm" aria-label={`Highscore: ${highScore}`}>Hi {highScore}</p>
                </div>

                {/* Instructions */}
                <div className="absolute bottom-4 left-4 text-muted text-sm z-10">
                    Tap balloons to pop them
                </div>
            </div>
        </div>
    );
};

export default BalloonGame;
