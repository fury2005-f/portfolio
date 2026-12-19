import { useRef, useState } from "react";
import { motion as Motion } from "motion/react";
import { groups, projectNames, skills } from "./skillData";

const usedIn = (item, project) => item.uses.some(([i]) => i === project);
const halo = "[text-shadow:0_0_6px_#05060f,0_0_6px_#05060f,0_0_6px_#05060f]";

export default function Skills() {
    const [filter, setFilter] = useState(null); // a group key or a project index
    const [open, setOpen] = useState(null);
    const dialog = useRef();
    const close = () => dialog.current.close();

    const show = (item) => {
        setOpen(item);
        dialog.current.showModal();
        dialog.current.scrollTop = 0;
    };

    return (
        <>
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter skills">
                {Object.entries(groups).map(([key, [label, color]]) => (
                    <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(filter === key ? null : key)}
                        className="rounded-full border bg-[#05060f]/80 px-4 py-2 text-sm font-semibold transition-colors aria-pressed:text-[#05060f]"
                        style={{ borderColor: color, color: filter === key ? undefined : color, backgroundColor: filter === key ? color : undefined }}>
                        {label}
                    </button>
                ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Show the skills behind a project">
                <span className={`text-sm uppercase tracking-[0.2em] ${halo}`}>⚗ Compounds</span>
                {projectNames.map((name, i) => (
                    <button key={name} type="button" aria-pressed={filter === i} onClick={() => setFilter(filter === i ? null : i)}
                        className="rounded-xl border border-white/30 bg-[#05060f]/80 px-3 py-2 text-left transition hover:border-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-[#05060f]">
                        <span className="block text-sm font-bold">{name}</span>
                        <span className="block text-xs opacity-70">{skills.filter((item) => usedIn(item, i)).map((item) => item.symbol).join("·")}</span>
                    </button>
                ))}
            </div>

            <p className={`mt-4 text-sm ${halo}`}>Click any tile to see what it is and how I used it. A dot means it is in one of the projects below.</p>

            <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] gap-2 md:grid-cols-[repeat(auto-fill,minmax(7rem,1fr))]">
                {skills.map((item, index) => {
                    const color = groups[item.group][1];
                    const lit = filter === null || filter === item.group || usedIn(item, filter);
                    return (
                        <Motion.li key={item.name} initial={{ opacity: 0, scale: 0, rotate: -25 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 180, damping: 15, delay: (index % 10) * 0.05 }}>
                            <div className={`transition duration-300 ${filter === null ? "" : lit ? "scale-105" : "opacity-15"}`}>
                                <button type="button" aria-label={item.name} aria-haspopup="dialog" onClick={() => show(item)}
                                    className="relative flex aspect-square w-full flex-col items-center justify-center rounded-xl border bg-[#0a0c1c]/85 p-1 transition duration-200 hover:-translate-y-1 hover:scale-110 hover:shadow-[0_0_28px_var(--c)]"
                                    style={{ "--c": color, borderColor: `${color}66` }}>
                                    {item.uses.length > 0 && <span aria-hidden="true" className="absolute right-2 top-2 size-1.5 rounded-full" style={{ backgroundColor: color }} />}
                                    <span className="font-[Segoe_UI,Arial,sans-serif] text-3xl font-extrabold md:text-4xl" style={{ color }}>{item.symbol}</span>
                                    <span className="mt-1 text-center text-[11px] leading-tight text-white/85">{item.name}</span>
                                </button>
                            </div>
                        </Motion.li>
                    );
                })}
            </ul>

            {/* native dialog: Esc, focus and the backdrop come free; the open and close animation is in index.css */}
            <dialog ref={dialog} aria-labelledby="skill-name" onClick={(e) => e.target === dialog.current && close()}
                className="skill-card m-auto max-h-[88vh] w-[min(36rem,94vw)] overflow-y-auto rounded-3xl border border-white/20 bg-[#0c0e1f] p-0 text-white shadow-[0_0_80px_rgba(120,90,255,0.5)]">
                {open && (
                    <div key={open.name} className="p-6 sm:p-8" style={{ borderTop: `4px solid ${groups[open.group][1]}` }}>
                        <div className="flex items-center gap-4">
                            <span aria-hidden="true" className="flex size-16 shrink-0 items-center justify-center rounded-2xl border font-[Segoe_UI,Arial,sans-serif] text-3xl font-extrabold" style={{ color: groups[open.group][1], borderColor: groups[open.group][1] }}>{open.symbol}</span>
                            <div>
                                <p className="text-xs uppercase tracking-[0.25em]" style={{ color: groups[open.group][1] }}>{groups[open.group][0]}</p>
                                <h3 id="skill-name" className="text-2xl font-extrabold tracking-tight sm:text-3xl">{open.name}</h3>
                            </div>
                        </div>
                        <p className="mt-5 leading-relaxed text-white/90">{open.about}</p>

                        <p className="mt-6 text-xs uppercase tracking-[0.25em] text-white/60">
                            {open.uses.length ? `How I used it · ${open.uses.length} ${open.uses.length > 1 ? "projects" : "project"}` : "Where I learned it"}
                        </p>
                        <ul className="mt-3 space-y-3">
                            {open.uses.map(([i, how], n) => (
                                <Motion.li key={i} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + n * 0.1 }}
                                    className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                    <a href={`#project-${i}`} onClick={close} className="font-bold hover:underline">{projectNames[i]} →</a>
                                    <p className="mt-1 text-sm leading-relaxed text-white/80">{how}</p>
                                </Motion.li>
                            ))}
                        </ul>
                        {open.note && <p className="mt-3 text-sm text-white/70">{open.note}</p>}
                        <button type="button" onClick={close} className="mt-6 w-full rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#05060f]">Close</button>
                    </div>
                )}
            </dialog>
        </>
    );
}
