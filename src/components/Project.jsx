import { useRef, useState } from "react";
import ProjectDetails from "./ProjectDetails";

const Project = ({ title, description, proof, subDescription, links, images, tags, setPreview }) => {
    const [isOpen, setIsOpen] = useState(false);
    const triggerRef = useRef(null);

    return (
        <>
            <div
                onMouseEnter={() => setPreview(images.web)}
                onMouseLeave={() => setPreview(null)}
                className="flex flex-col items-start gap-5 border-b border-rule py-8 sm:flex-row sm:items-center sm:justify-between sm:py-10"
            >
                <div className="min-w-0">
                    <h3 className="text-2xl font-semibold text-ink">{title}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <span key={tag.id} className="rounded-pill border border-rule bg-paper-2 px-3 py-1 text-sm text-ink-2">
                                {tag.name}
                            </span>
                        ))}
                    </div>
                    {proof && (
                        <p className="mt-3 max-w-[68ch] text-sm text-ink-2">{proof}</p>
                    )}
                </div>
                <button
                    type="button"
                    ref={triggerRef}
                    aria-haspopup="dialog"
                    aria-label={`Read More about ${title}`}
                    onClick={() => {
                        setPreview(null);
                        setIsOpen(true);
                    }}
                    className="btn btn--secondary shrink-0"
                >
                    Read More
                </button>
            </div>
            {isOpen && (
                <ProjectDetails
                    title={title}
                    description={description}
                    subDescription={subDescription}
                    images={images}
                    tags={tags}
                    links={links}
                    triggerRef={triggerRef}
                    closeModal={() => setIsOpen(false)}
                />
            )}
        </>
    );
};

export default Project;
