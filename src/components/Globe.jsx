"use client";

import { useMediaQuery } from "react-responsive";
import { useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

import { twMerge } from "tailwind-merge";

const MOVEMENT_DAMPING = 1400;

const GLOBE_CONFIG = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 1,
  diffuse: 0.4,
  mapSamples: 16000,
  mapBrightness: 1.2,
  scale: 1,
  offset: [0, 0],
  markers: [
    { location: [14.279941902515823, 120.99297217441922], size: 0.1 },
  ],
};

// Cobe takes normalized sRGB channels. Let the browser convert the OKLCH tokens.
function globeColors(canvas) {
  const pixel = document.createElement("canvas");
  pixel.width = pixel.height = 1;
  const context = pixel.getContext("2d");
  const styles = getComputedStyle(canvas);
  function channels(token) {
    context.fillStyle = styles.getPropertyValue(token).trim();
    context.fillRect(0, 0, 1, 1);
    const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
    return [r / 255, g / 255, b / 255];
  }
  return {
    baseColor: channels("--color-muted"),
    markerColor: channels("--color-ink"),
    glowColor: channels("--color-accent"),
  };
}

export function Globe({ className, config = GLOBE_CONFIG }) {
  const reducedMotion = useMediaQuery({ query: "(prefers-reduced-motion: reduce)" });
  const canvasRef = useRef(null);
  const pointerInteracting = useRef(null);

  const r = useMotionValue(0);
  const rs = useSpring(r, {
    mass: 1,
    damping: 30,
    stiffness: 100,
  });

  const updatePointerInteraction = (value) => {
    pointerInteracting.current = value;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value !== null ? "grabbing" : "grab";
    }
  };

  const updateMovement = (clientX) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current;
      r.set(r.get() + delta / MOVEMENT_DAMPING);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    let globe;
    let disposed = false;
    let inView = false;
    let loading = false;
    let resumeFrame = null;
    const isVisible = () => inView && !document.hidden;
    let phi = config.phi ?? 0;
    let width;
    const onResize = () => {
      width = canvas.offsetWidth * (config.devicePixelRatio ?? 2);
    };

    async function load() {
      loading = true;
      const { default: createGlobe } = await import("cobe");
      loading = false;
      if (disposed || !isVisible()) return;
      onResize();
      globe = createGlobe(canvas, {
        ...globeColors(canvas),
        ...config,
        width,
        height: width,
        onRender(state) {
          if (!reducedMotion && isVisible() && pointerInteracting.current === null) {
            phi += 0.005;
          }
          state.phi = phi + (reducedMotion ? r.get() : rs.get());
          state.width = state.height = width;
        },
      });
      window.addEventListener("resize", onResize);
    }

    function syncVisibility() {
      if (disposed) return;
      if (!isVisible()) {
        if (resumeFrame !== null) cancelAnimationFrame(resumeFrame);
        resumeFrame = null;
        globe?.toggle(false);
      } else if (!globe) {
        if (!loading) load();
      } else if (!globe.shouldRender && resumeFrame === null) {
        // Let the renderer's last queued frame drain before restarting its loop.
        resumeFrame = requestAnimationFrame(() => {
          resumeFrame = null;
          if (!disposed && isVisible()) globe.toggle(true);
        });
      }
    }

    const observer = new IntersectionObserver((entries) => {
      inView = entries[entries.length - 1].isIntersecting;
      syncVisibility();
    });
    observer.observe(canvas);
    document.addEventListener("visibilitychange", syncVisibility);

    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      if (resumeFrame !== null) cancelAnimationFrame(resumeFrame);
      globe?.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, [r, rs, config, reducedMotion]);

  return (
    <div
      className={twMerge(
        "mx-auto aspect-[1/1] w-full max-w-[600px]",
        className
      )}
    >
      <canvas
        aria-hidden="true"
        className="size-[30rem] cursor-grab active:cursor-grabbing [contain:layout_paint_size]"
        ref={canvasRef}
        onPointerDown={(e) => {
          updatePointerInteraction(e.clientX);
        }}
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) =>
          e.touches[0] && updateMovement(e.touches[0].clientX)
        }
      />
    </div>
  );
}
