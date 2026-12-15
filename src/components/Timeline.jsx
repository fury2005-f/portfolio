import { useScroll, useTransform, useReducedMotion, motion } from "motion/react";
import { useRef } from "react";

export const Timeline = ({ data }) => {
    const containerRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 10%", "end 50%"],
    });

    const scaleYTransform = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

    return (
        <div className="relative c-space section-spacing" ref={containerRef}>
            <h2 className="text-heading">Education & Milestones</h2>
            <div aria-hidden="true" className="mt-12 h-px w-full bg-rule" />
            <div className="relative pb-20">
                {data.map((item, index) => (
                    <div
                        key={index}
                        className="flex justify-start pt-8 md:pt-12 md:gap-8"
                    >
                        <div className="sticky top-40 z-10 flex flex-col self-start items-center md:flex-row md:shrink-0 max-w-xs lg:max-w-sm md:w-full">
                            <div
                                aria-hidden="true"
                                className="absolute left-2 top-1.5 -translate-x-1/2 h-3.5 w-3.5 rounded-full border border-accent bg-paper"
                            />
                            <div className="hidden md:flex md:flex-col md:gap-1.5 md:pl-12 text-left">
                                <p className="text-sm text-muted">{item.date}</p>
                                <h3 className="text-2xl font-semibold leading-snug text-ink">
                                    {item.title}
                                </h3>
                                <p className="text-base text-ink-2">{item.job}</p>
                            </div>
                        </div>

                        <div className="relative min-w-0 flex-1 pl-9 pr-2 md:pl-4 md:pr-0">
                            <div className="mb-4 flex flex-col gap-1 text-left md:hidden">
                                <p className="text-sm text-muted">{item.date}</p>
                                <h3 className="text-xl font-semibold leading-snug text-ink">
                                    {item.title}
                                </h3>
                                <p className="text-base text-ink-2">{item.job}</p>
                            </div>
                            <ul className="divide-y divide-rule">
                                {item.contents.map((content, contentIndex) => (
                                    <li
                                        key={contentIndex}
                                        className="py-4 first:pt-0 last:pb-0 text-base leading-relaxed text-ink-2 max-w-[68ch]"
                                    >
                                        {content}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-2 top-0 bottom-0 w-px bg-rule"
                >
                    <motion.div
                        style={
                            prefersReducedMotion
                                ? { scaleY: 1, opacity: 1 }
                                : { scaleY: scaleYTransform, opacity: opacityTransform }
                        }
                        className="absolute inset-0 origin-top w-px bg-accent"
                    />
                </div>
            </div>
        </div>
    );
};