"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "motion/react";
import { twMerge } from "tailwind-merge";

export const FlipWords = ({ words, duration = 3000, className }) => {
  const reducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion || words.length < 2) return;

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, duration);
    return () => clearInterval(timer);
  }, [duration, reducedMotion, words.length]);

  const currentWord = reducedMotion ? words[0] : words[index];

  return (
    <div className={twMerge("grid", className)}>
      <span className="sr-only">{words.join(", ")}</span>
      {/* Reserve the widest word so the centered layout stays still. */}
      {words.map((word) => (
        <span aria-hidden="true" key={word} className="invisible col-start-1 row-start-1">
          {word}
        </span>
      ))}
      {reducedMotion ? (
        <span aria-hidden="true" className="col-start-1 row-start-1">{currentWord}</span>
      ) : (
        <AnimatePresence initial={false}>
          <Motion.span
            aria-hidden="true"
            key={currentWord}
            className="col-start-1 row-start-1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {currentWord}
          </Motion.span>
        </AnimatePresence>
      )}
    </div>
  );
};
