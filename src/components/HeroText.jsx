import { motion as Motion, useReducedMotion } from "motion/react";
import { FlipWords } from "./FlipWords";

const words = ["Full-Stack", "ML-Powered", "Cloud-Native", "End-to-End"];

export default function HeroText() {
    const reducedMotion = useReducedMotion();

    return (
        <Motion.div
            initial={reducedMotion ? false : { y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: "easeOut" }}
            className="relative isolate mx-auto w-fit max-w-full text-center font-medium leading-tight text-ink-2 md:mx-0 md:text-left"
        >
            {/* Keep contrast local to the copy where the sky gradients fade out. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-24 -z-10 bg-paper/70 mask-x-from-[calc(100%-6rem)] mask-y-from-[calc(100%-6rem)]"
            />
            <h1 className="mb-6 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.15] text-ink">
                Hi, I'm Bharath S
            </h1>
            <p className="text-[clamp(1.5rem,3vw,2.25rem)]">A builder of</p>
            <FlipWords
                words={words}
                className="my-2 text-[min(13vw,3.5rem)] font-extrabold leading-[1.1] text-ink md:text-[clamp(3.5rem,9vw,7rem)]"
            />
            <p className="text-balance text-[clamp(1.25rem,2.5vw,2rem)]">
                software &amp; data products
            </p>
        </Motion.div>
    );
}
