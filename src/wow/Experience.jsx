import { useRef } from "react";
import { motion as Motion, useScroll, useSpring, useTransform } from "motion/react";
import { experiences } from "../constants";

// A comet rides down the line as you scroll and ignites each milestone it reaches.
function Milestone({ item, index }) {
    const left = index % 2 === 0;
    return (
        <li className={`relative pl-12 md:w-1/2 md:pl-0 ${left ? "md:pr-14" : "md:ml-auto md:pl-14"}`}>
            <Motion.span aria-hidden="true" className={`absolute left-[0.45rem] top-7 size-5 rounded-full border-2 border-[#ff9a3c] md:top-10 ${left ? "md:left-auto md:-right-2.5" : "md:-left-2.5"}`}
                initial={{ backgroundColor: "#05060f", boxShadow: "0 0 0px #ff9a3c" }}
                whileInView={{ backgroundColor: "#ff9a3c", boxShadow: "0 0 30px 8px rgba(255,154,60,0.6)" }}
                viewport={{ margin: "0px 0px -45% 0px", once: true }} />
            <Motion.article
                initial={{ opacity: 0, x: left ? -80 : 80, rotateY: left ? 18 : -18 }}
                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 70, damping: 16 }}
                whileHover={{ y: -6 }}
                style={{ transformPerspective: 900 }}
                className="overflow-hidden rounded-3xl border border-white/15 bg-[#0c0e1f]/80 p-6 backdrop-blur-md transition-[border-color,box-shadow] hover:border-[#ff9a3c] hover:shadow-[0_0_50px_rgba(255,154,60,0.25)]">
                <p aria-hidden="true" className="pointer-events-none absolute right-4 top-1 text-7xl font-extrabold tracking-tighter text-white/[0.07]">{item.date.slice(0, 4)}</p>
                <p className="text-sm text-[#ff9a3c]">{item.date}</p>
                <h3 className="mt-2 text-2xl font-bold md:text-3xl">{item.title}</h3>
                <p className="text-white/65">{item.job}</p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-white/80">
                    {item.contents.map((line) => <li key={line}>{line}</li>)}
                </ul>
            </Motion.article>
        </li>
    );
}

export default function Experience() {
    const track = useRef();
    const { scrollYProgress } = useScroll({ target: track, offset: ["start 55%", "end 55%"] });
    const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
    const head = useTransform(progress, (v) => `${v * 100}%`);

    return (
        <div ref={track} className="relative mt-12">
            <div aria-hidden="true" className="absolute inset-y-0 left-4 w-0.5 bg-white/10 md:left-1/2">
                <Motion.div className="h-full w-full origin-top bg-gradient-to-b from-[#4ea8ff] via-[#d77bff] to-[#ff9a3c]" style={{ scaleY: progress }} />
                <Motion.div className="absolute left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_28px_10px_rgba(215,123,255,0.8)]" style={{ top: head }} />
            </div>
            <ul className="space-y-10">
                {experiences.map((item, index) => <Milestone key={item.title} item={item} index={index} />)}
            </ul>
        </div>
    );
}
