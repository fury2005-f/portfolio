import { twMerge } from "tailwind-merge";
import { useEffect, useRef } from "react";
import { useMediaQuery } from "react-responsive";

export const Particles = ({
    className = "",
    quantity = 100,
    staticity = 50,
    ease = 50,
    size = 0.4,
    refresh = false,
    color = "var(--color-ink)",
    vx = 0,
    vy = 0,
    ...props
}) => {
    const canvasRef = useRef(null);
    const reducedMotion = useMediaQuery({ query: "(prefers-reduced-motion: reduce)" });

    useEffect(() => {
        if (reducedMotion) return;
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        if (!context) return;

        let width, height, circles, frame;
        let mouseX = 0;
        let mouseY = 0;

        const createCircle = () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            translateX: 0,
            translateY: 0,
            size: Math.floor(Math.random() * 2) + size,
            alpha: 0,
            targetAlpha: Math.random() * 0.6 + 0.1,
            dx: (Math.random() - 0.5) * 0.1,
            dy: (Math.random() - 0.5) * 0.1,
            magnetism: (0.1 + Math.random() * 4) / staticity,
        });

        function resize() {
            const dpr = window.devicePixelRatio || 1;
            width = canvas.parentElement.offsetWidth;
            height = canvas.parentElement.offsetHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            context.scale(dpr, dpr);
            context.fillStyle = getComputedStyle(canvas).color;
            circles = Array.from({ length: quantity }, createCircle);
        }

        function move(event) {
            const rect = canvas.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            if (x >= 0 && x <= width && y >= 0 && y <= height) {
                mouseX = x - width / 2;
                mouseY = y - height / 2;
            }
        }

        function animate() {
            context.clearRect(0, 0, width, height);
            circles.forEach((circle, index) => {
                circle.x += circle.dx + vx;
                circle.y += circle.dy + vy;
                circle.translateX += (mouseX * circle.magnetism - circle.translateX) / ease;
                circle.translateY += (mouseY * circle.magnetism - circle.translateY) / ease;

                const x = circle.x + circle.translateX;
                const y = circle.y + circle.translateY;
                const edge = Math.min(x, width - x, y, height - y) - circle.size;
                circle.alpha = Math.min(circle.alpha + 0.02, circle.targetAlpha);
                context.globalAlpha = circle.alpha * Math.max(0, Math.min(1, edge / 20));
                context.beginPath();
                context.arc(x, y, circle.size, 0, 2 * Math.PI);
                context.fill();

                if (Math.min(circle.x, width - circle.x, circle.y, height - circle.y) < -circle.size) {
                    circles[index] = createCircle();
                }
            });
            frame = requestAnimationFrame(animate);
        }

        function pause() {
            cancelAnimationFrame(frame);
            window.removeEventListener("mousemove", move);
            window.removeEventListener("resize", resize);
        }

        function updateVisibility() {
            pause();
            if (document.hidden) return;
            if (width !== canvas.parentElement.offsetWidth || height !== canvas.parentElement.offsetHeight) {
                resize();
            }
            window.addEventListener("mousemove", move);
            window.addEventListener("resize", resize);
            frame = requestAnimationFrame(animate);
        }

        updateVisibility();
        document.addEventListener("visibilitychange", updateVisibility);
        return () => {
            pause();
            document.removeEventListener("visibilitychange", updateVisibility);
        };
    }, [color, quantity, size, staticity, ease, refresh, vx, vy, reducedMotion]);

    return (
        <div className={twMerge("pointer-events-none", className)} aria-hidden="true" {...props}>
            {!reducedMotion && (
                <canvas aria-hidden="true" ref={canvasRef} className="size-full" style={{ color }} />
            )}
        </div>
    );
};
