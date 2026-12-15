import { useId, useLayoutEffect, useRef, useState } from "react";

const ProjectNotes = ({ notes, highlighted }) => {
    if (!notes?.length) return null;

    return (
        <ul className={`max-w-[68ch] list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-accent ${highlighted ? "text-ink" : "text-ink-2"}`}>
            {notes.map((note, index) => (
                <li key={index}>{note}</li>
            ))}
        </ul>
    );
};

const trapTab = (event) => {
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll("button:enabled, a[href]");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.target === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
    }
};

const ProjectDetails = ({ title, description, subDescription, links, images, tags, closeModal, triggerRef }) => {
    const dialogRef = useRef(null);
    const closeRef = useRef(null);
    const titleId = useId();
    const [showMobile, setShowMobile] = useState(false);
    const [highlight, setHighlight] = useState(null);
    const liveUrl = typeof links?.live === "string" ? links.live.trim() : "";
    const codeUrl = typeof links?.demo === "string" ? links.demo.trim() : "";

    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        const trigger = triggerRef.current;
        const root = document.documentElement;
        const previousRootY = root.style.overflowY;
        const previousBodyY = document.body.style.overflowY;
        root.style.overflowY = "hidden";
        document.body.style.overflowY = "hidden";
        dialog.showModal();
        closeRef.current.focus();

        return () => {
            dialog.close();
            root.style.overflowY = previousRootY;
            document.body.style.overflowY = previousBodyY;
            trigger.focus({ preventScroll: true });
        };
    }, [triggerRef]);

    return (
        <dialog
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onKeyDown={trapTab}
            onCancel={(event) => {
                event.preventDefault();
                closeModal();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) closeModal();
            }}
            className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-transparent px-3 py-6 text-left text-ink backdrop:bg-paper/80 open:flex sm:p-8"
        >
            <div className="m-auto w-full min-w-0 max-w-6xl rounded-card border border-rule bg-paper-2 p-4 shadow-card sm:p-7">
                <header className="flex flex-wrap items-center gap-3">
                    <button
                        type="button"
                        ref={closeRef}
                        aria-label="Close project details"
                        onClick={closeModal}
                        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-pill border border-rule-2 hover:border-accent"
                    >
                        <img src="assets/arrow-left.svg" alt="" className="size-5" />
                    </button>
                    <h2 id={titleId} className="min-w-0 flex-1 text-xl font-semibold sm:text-3xl">{title}</h2>
                    <div className="flex basis-full flex-wrap gap-2 md:basis-auto">
                        {tags.map((tag) => (
                            <img key={tag.id} src={tag.path} alt={tag.name} className="size-9 rounded-pill bg-paper-3 p-2" />
                        ))}
                    </div>
                </header>
                <p className="my-5 max-w-[68ch] leading-[1.6] text-ink-2">{description}</p>
                <div className="grid items-start gap-6 border-y border-rule py-5 lg:grid-cols-[3fr_2fr]">
                    <div className="relative">
                        <img src={images.web} alt={title} className="w-full rounded-card" />
                        <div
                            className="absolute top-0 right-0 h-3/5 w-1/5"
                            onMouseEnter={() => setHighlight("web")}
                            onMouseLeave={() => setHighlight(null)}
                        />
                        <div
                            className="absolute bottom-0 left-0 h-2/5 w-full"
                            onMouseEnter={() => setHighlight("general")}
                            onMouseLeave={() => setHighlight(null)}
                        />
                    </div>
                    <div className="space-y-2">
                        <ProjectNotes notes={subDescription.general} highlighted={highlight === "general"} />
                        <ProjectNotes notes={subDescription.web} highlighted={highlight === "web"} />
                    </div>
                    {showMobile && images.mobile && (
                        <>
                            <img
                                src={images.mobile}
                                alt={`${title} Mobile`}
                                className="mx-auto max-h-[70dvh] max-w-full rounded-card"
                                onMouseEnter={() => setHighlight("mobile")}
                                onMouseLeave={() => setHighlight(null)}
                            />
                            <ProjectNotes notes={subDescription.mobile} highlighted={highlight === "mobile"} />
                        </>
                    )}
                </div>
                {(images.mobile || liveUrl || codeUrl) && (
                    <div className="mt-5 flex flex-wrap items-center justify-end gap-4">
                        {images.mobile && (
                            <button
                                type="button"
                                aria-expanded={showMobile}
                                onClick={() => setShowMobile(!showMobile)}
                                className="btn btn--secondary mr-auto"
                            >
                                {showMobile ? "Close preview" : "View application"}
                            </button>
                        )}
                        {liveUrl && (
                            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                                Live demo
                            </a>
                        )}
                        {codeUrl && (
                            <a href={codeUrl} target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
                                View code
                            </a>
                        )}
                    </div>
                )}
            </div>
        </dialog>
    );
};

export default ProjectDetails;
