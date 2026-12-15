import { motion as Motion, useReducedMotion } from "motion/react";
import { mySocials } from "../constants";
import { FlipWords } from "./FlipWords";

const words = ["Full-Stack", "ML-Powered", "End-to-End"];
const github = mySocials.find((social) => social.name === "Github");

export default function HeroText() {
    const reducedMotion = useReducedMotion();

    return (
        <Motion.div
            initial={reducedMotion ? false : { y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.45, ease: "easeOut" }}
            className="mx-auto w-fit max-w-full text-center font-medium leading-tight text-ink-2 [text-shadow:0_2px_24px_color-mix(in_oklab,var(--color-paper)_70%,transparent)] md:mx-0 md:text-left"
        >
            <h1 className="mb-6 text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.15] text-ink">
                Hi, I'm Bharath S
            </h1>
            <p className="text-[clamp(1.5rem,3vw,2.25rem)]">
                <span className="md:hidden">Building</span>
                <span className="hidden md:block">A builder of</span>
            </p>
            <FlipWords
                words={words}
                className="my-2 text-[min(13vw,3.5rem)] font-extrabold leading-[1.1] text-ink md:text-[clamp(3.5rem,9vw,7rem)]"
            />
            <p className="text-balance text-[clamp(1.25rem,2.5vw,2rem)]">
                <span className="md:hidden">products</span>
                <span className="hidden md:block">software &amp; data products</span>
            </p>
            <div className="mt-8 flex justify-center gap-3 md:justify-start">
                <a href="#work" className="btn btn--primary">
                    View projects
                </a>
                <a
                    href={github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary"
                >
                    GitHub
                </a>
            </div>
        </Motion.div>
    );
}
