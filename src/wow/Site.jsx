import { useEffect, useRef, useState } from "react";
import Field from "./Field";
import Skills from "./Skills";
import Experience from "./Experience";
import { motion as Motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Contact from "../sections/Contact";
import Footer from "../sections/Footer";
import { myProjects } from "../constants";

const RESUME = "https://drive.google.com/file/d/1Sf8hwmd8Er_ZfedwoXTqfq8PMQVIjJlE/view";
const GITHUB = "https://github.com/fury2005-f";

const live = {
    ComplaintRadar: "https://complaintradar-bharath.streamlit.app",
    "Sentiment Analysis Dashboard": "https://sentiment-analysis-system-mu.vercel.app",
};

const [radar, maintenance, sentiment, bank] = myProjects;
const projects = [
    { project: radar, stat: <CountUp to={85} />, unit: "of escalations caught by reviewing the riskiest 30% of each week's queue, on January to June 2026 complaints never used for fitting.", accent: "text-[#ff9a3c]", shot: "ComplaintRadar charts: cost and escalations caught against share of queue reviewed" },
    { project: maintenance, stat: "0.81", unit: "F1-score on the failure class", accent: "text-[#38e8c0]", shot: "Chart comparing nine models on accuracy, precision, recall, F1, ROC-AUC and PR-AUC" },
    { project: sentiment, stat: "VADER", unit: "NLTK scoring, served through a Flask REST API", accent: "text-[#4dff8c]", shot: "Sentiment dashboard web page showing its Flask API, SQLite and VADER panels" },
    { project: bank, stat: "JDBC", unit: "Java Swing over MySQL, with login and overdraft checks", accent: "text-[#ffc24a]", shot: "Bank app Accounts Dashboard listing sample accounts with type, balance, branch and city" },
];

const kicker = "text-sm uppercase tracking-[0.3em] text-[#ff9a3c]";
const shadow = "[text-shadow:0_0_24px_#05060f,0_0_8px_#05060f]";
const solid = "rounded-full bg-white px-4 py-3 font-semibold text-[#05060f] transition-transform sm:px-6 hover:scale-105";
const ghost = "rounded-full border border-white/40 bg-[#05060f]/60 px-4 py-3 font-semibold sm:px-6 transition-colors hover:border-white";

const Out = ({ href, className, children }) => (
    <a href={href} target="_blank" rel="noreferrer" className={className}>{children}</a>
);

function Links({ project }) {
    return (
        <div className="mt-5 flex flex-wrap gap-2 sm:mt-7 sm:gap-3">
            {live[project.title] && <Out href={live[project.title]} className={solid}>Live demo ↗</Out>}
            <Out href={project.links.demo} className={ghost}>GitHub repo ↗</Out>
        </div>
    );
}

function CountUp({ to }) {
    const ref = useRef();
    const [value, setValue] = useState(0);
    useEffect(() => {
        let frame;
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            const start = performance.now();
            const tick = (now) => {
                const t = Math.min((now - start) / 1400, 1);
                setValue(Math.round(to * (1 - (1 - t) ** 3)));
                if (t < 1) frame = requestAnimationFrame(tick);
            };
            frame = requestAnimationFrame(tick);
        }, { threshold: 0.8 });
        observer.observe(ref.current);
        return () => { observer.disconnect(); cancelAnimationFrame(frame); };
    }, [to]);
    return <span ref={ref} className="tabular-nums">{value}%</span>;
}

// each project glides in from the sides, tilted in 3D, tied to the scroll position
function ProjectRow({ project, stat, unit, accent, shot, index }) {
    const ref = useRef();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 15%"] });
    const p = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
    const textX = useTransform(p, [0, 1], [-120, 0]);
    const shotX = useTransform(p, [0, 1], [180, 0]);
    const rotateY = useTransform(p, [0, 1], [-38, 0]);
    const scale = useTransform(p, [0, 1], [0.75, 1]);
    const opacity = useTransform(p, [0, 0.7], [0, 1]);
    const still = useReducedMotion();

    return (
        <section ref={ref} id={`project-${index}`} className="grid min-h-screen items-center gap-10 px-6 py-24 md:px-[7vw] lg:grid-cols-2">
            <Motion.div style={still ? undefined : { x: textX, opacity }} className={`rounded-3xl bg-[#05060f]/75 p-5 backdrop-blur-sm sm:p-7 ${shadow}`}>
                <p className={kicker}>Projects · 0{index + 1}</p>
                <h2 className="mt-3 text-[clamp(2.2rem,4.5vw,4rem)] font-bold leading-[1.05] tracking-tight">{project.title}</h2>
                <p className="mt-4 text-white/85">{project.description}</p>
                <p className={`mt-5 text-6xl font-extrabold tracking-tight md:text-7xl ${accent}`}>{stat}</p>
                <p className="max-w-md text-sm text-white/75">{unit}</p>
                <p className="mt-4 text-sm text-white/65">{project.tags.map((tag) => tag.name).join(" · ")}</p>
                <Links project={project} />
            </Motion.div>
            <Motion.div style={still ? undefined : { x: shotX, rotateY, scale, opacity, transformPerspective: 1100 }} className="justify-self-center">
                <Out href={project.images.web} className="block rounded-3xl border border-white/20 bg-white p-2 shadow-[0_0_60px_rgba(80,120,255,0.35)] transition-transform duration-300 hover:scale-[1.03]">
                    <img src={project.images.web} alt={shot} loading="lazy" className="max-h-[65vh] w-auto max-w-full rounded-2xl" />
                </Out>
            </Motion.div>
        </section>
    );
}

const sections = ["skills", "projects", "experience", "contact"];

export default function Site() {
    const { scrollYProgress } = useScroll();
    const [active, setActive] = useState("");
    useEffect(() => {
        // whichever section crosses the middle of the screen is the current one
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
        }, { rootMargin: "-50% 0px -50% 0px" });
        ["home", ...sections].forEach((id) => observer.observe(document.getElementById(id)));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="bg-[#05060f] text-white">
            <Field />
            <Motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-30 h-1 origin-left bg-gradient-to-r from-[#4ea8ff] via-[#d77bff] to-[#ff9a3c]" style={{ scaleX: scrollYProgress }} />

            <nav aria-label="Main" className="fixed inset-x-0 top-0 z-20 flex items-center justify-between gap-3 bg-[#05060f]/70 px-3 py-3 backdrop-blur md:px-[7vw]">
                <a href="#top" className="hidden font-bold sm:block">Bharath S</a>
                <div className="flex w-full items-center justify-between gap-2 text-xs sm:w-auto sm:justify-end sm:gap-5 sm:text-sm md:gap-7">
                    {sections.map((id) => (
                        <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}
                            className="border-b-2 border-transparent capitalize transition-colors aria-[current]:border-[#ff9a3c] aria-[current]:text-[#ff9a3c]">{id}</a>
                    ))}
                    <Out href={RESUME} className="rounded-full bg-white px-3 py-1.5 font-semibold sm:px-4 text-[#05060f]">Resume</Out>
                </div>
            </nav>

            <main id="top" className="relative z-10">
                <section id="home" className="h-screen">
                    <div className={`flex h-full flex-col items-center px-6 pt-[16vh] text-center ${shadow}`}>
                        <h1 className="text-[clamp(3.5rem,13vw,11rem)] font-extrabold leading-none tracking-tighter">Bharath S</h1>
                        <p className="mx-auto mt-5 max-w-none text-lg text-white/85 md:text-2xl">Full-stack and machine learning developer</p>
                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            <Out href={RESUME} className={solid}>Resume</Out>
                            <Out href={GITHUB} className={ghost}>GitHub</Out>
                        </div>
                        <p className="mx-auto mt-10 max-w-none text-sm uppercase tracking-[0.3em]">Scroll ↓</p>
                    </div>
                </section>

                <section id="skills" className="min-h-screen px-6 pb-16 pt-24 md:px-[7vw]">
                    <p className={kicker}>What I work with</p>
                    <h2 className={`mt-3 text-[clamp(4rem,14vw,11rem)] font-extrabold leading-none tracking-tighter ${shadow}`}>Skills</h2>
                    <Skills />
                </section>

                <div id="projects">
                    {projects.map((entry, i) => <ProjectRow key={entry.project.title} index={i} {...entry} />)}
                </div>

                <section id="experience" className="min-h-screen px-6 pb-20 pt-24 md:px-[7vw]">
                    <h2 className={`text-[clamp(3rem,9vw,7rem)] font-extrabold leading-none tracking-tighter ${shadow}`}>Experience</h2>
                    <Experience />
                </section>

                <div id="contact" className="mx-auto max-w-7xl scroll-mt-16">
                    <Contact />
                    <Footer />
                </div>
            </main>
        </div>
    );
}
