import { motion } from "motion/react";
import { useState, useEffect } from "react";

const ProjectDetails = ({title, description, subDescription, links, images, tags, closeModal}) => {
    const [showGenDesc, setShowGenDesc] = useState(false);
    const [showWebDesc, setShowWebDesc] = useState(false);
    const [showMobile, setShowMobile] = useState(false);
    const [showMobDesc, setShowMobDesc] = useState(false);

    const closeProject = () => {
        setShowGenDesc(false);
        setShowWebDesc(false);
        setShowMobDesc(false);
        closeModal();
    };

    // Lock background scroll and allow Escape to close while the modal is open
    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (e) => {
            if (e.key === "Escape") closeProject();
        };
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div
            className="fixed inset-0 z-[60] overflow-y-auto backdrop-blur-sm bg-black/50 px-3 py-6 sm:px-6 sm:py-10"
            onClick={closeProject}
        >
            <div className="min-h-full flex items-center justify-center">
                <motion.div
                    className="relative w-full max-w-6xl border shadow-sm rounded-2xl bg-gradient-to-l from-midnight to-navy border-white/10"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="flex flex-col lg:flex-row gap-4 mx-auto">
                        {/* Mobile Preview */}
                        {showMobile &&
                            <div className="p-5 hover-animation group flex items-center justify-center">
                                {images.mobile && (
                                    <div className="relative max-w-[280px] mx-auto">
                                        {/* Mobile Listener */}
                                        <div
                                            className="absolute w-[50%] h-full left-0 top-0 z-10"
                                            onMouseEnter={() => setShowMobDesc(true)}
                                            onMouseLeave={() => setShowMobDesc(false)}
                                        />

                                        {/* Mobile Description */}
                                        {subDescription.mobile &&
                                        <div className={
                                            `absolute w-full h-full px-4 inset-y-0 left-0
                                            ${showMobDesc ? "opacity-100" : "opacity-0"}
                                            transition-opacity duration-200
                                            bg-gradient-to-r from-midnight/80 via-midnight/60 to-transparent rounded-3xl`
                                        }>
                                            <div className="w-full h-full flex flex-col justify-center absolute left-4 gap-4 pr-4">
                                                {subDescription.mobile.map((webDesc, index) => (
                                                    <p
                                                        key={index}
                                                        className={
                                                            `p-3 flex items-center transform-gpu
                                                            font-normal text-sm text-white
                                                            bg-white/10 backdrop-blur-sm
                                                            rounded-xl border border-white/10`}
                                                    >
                                                        {webDesc}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>
                                        }

                                        <img
                                            src={images.mobile}
                                            alt={`${title} Mobile`}
                                            className="w-full h-auto max-h-[70vh] rounded-3xl"
                                        />
                                    </div>
                                )}
                            </div>
                        }

                        {/* Web Preview */}
                        <div className="p-4 sm:p-5 flex-1 min-w-0">
                            {/* Header */}
                            <div className="mb-4 flex flex-wrap items-center gap-3">
                                {/* Back Button */}
                                <button onClick={closeProject} className="shrink-0 p-2 rounded-sm bg-midnight hover:bg-gray-500 hover-animation cursor-pointer">
                                    <img src="assets/arrow-left.svg" className="w-5 h-5 sm:w-6 sm:h-6"/>
                                </button>
                                {/* Project Title */}
                                <h1 className="flex-1 min-w-0 text-xl sm:text-3xl font-bold text-white truncate">{title}</h1>
                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 justify-end">
                                    {tags.map((tag) => (
                                        <img key={tag.id} src={tag.path} alt={tag.name} className="p-1 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm w-8 h-8 sm:w-10 sm:h-10 hover-animation" />
                                    ))}
                                </div>
                            </div>

                            {/* Description */}
                            <p className="mb-3 font-normal text-neutral-400 text-justify">{description}</p>
                            <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent my-4 h-[1px] w-full" />

                            {/* Body */}
                            <div className="relative hover-animation group mb-4">
                                {/* Web Description Listener */}
                                <div
                                    className="absolute w-[20%] h-[60%] right-0 top-0 z-10 hidden sm:block"
                                    onMouseEnter={() => setShowWebDesc(true)}
                                    onMouseLeave={() => setShowWebDesc(false)}
                                />
                                {/* General Description Listener */}
                                <div
                                    className="absolute w-full h-[40%] left-0 bottom-0 z-10 hidden sm:block"
                                    onMouseEnter={() => setShowGenDesc(true)}
                                    onMouseLeave={() => setShowGenDesc(false)}
                                />

                                {/* Web Image */}
                                <img src={images.web} alt={title} className="w-full rounded-2xl" />

                                {/* General Description */}
                                {subDescription.general &&
                                    <div className={
                                        `absolute w-full h-[50%] px-4 bottom-0 hidden sm:block
                                        ${showGenDesc ? "opacity-100" : "opacity-0"}
                                        transition-opacity duration-200
                                        bg-gradient-to-t from-midnight/80 via-midnight/60 to-transparent`
                                    }>
                                        <div className={`grid gap-3 h-24 pr-4 absolute ${
                                            subDescription.general.length <= 3 ? showMobile ? 'grid-cols-3 top-[50%]' : 'grid-cols-3 top-[60%]' :
                                            subDescription.general.length === 4 ? showMobile ? 'grid-cols-2 top-[30%]' : 'grid-cols-2 top-[55%]' :
                                            subDescription.general.length === 5 ? showMobile ? 'grid-cols-6 top-[30%]' : 'grid-cols-6 top-[48%]' :
                                            'grid-cols-3'
                                        }`}>
                                            {subDescription.general.map((genDesc, index) => (
                                                <p
                                                    key={index}
                                                    className={
                                                        `p-3 flex items-center transform-gpu
                                                        font-normal text-sm text-white
                                                        bg-white/10 backdrop-blur-sm
                                                        rounded-xl border border-white/10
                                                        ${subDescription.general.length === 5 ? index < 3 ? 'col-span-2' : 'col-span-3' : ''}`}
                                                >
                                                    {genDesc}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                }

                                {/* Web Description */}
                                {subDescription.web &&
                                    <div className={
                                        `absolute w-[75%] h-full px-4 inset-y-0 right-0 hidden sm:block
                                        ${showWebDesc ? "opacity-100" : "opacity-0"}
                                        transition-opacity duration-200
                                        bg-gradient-to-l from-midnight/80 via-midnight/60 to-transparent`
                                    }>
                                        <div className={`${showMobile ? 'w-[50%] h-full flex flex-col justify-center absolute right-4 gap-4' : 'w-[50%] h-full flex flex-col justify-center absolute right-2 gap-8'}`}>
                                            {subDescription.web.map((webDesc, index) => (
                                                <p
                                                    key={index}
                                                    className={
                                                        `p-3 flex items-center transform-gpu
                                                        font-normal text-sm text-white
                                                        bg-white/10 backdrop-blur-sm
                                                        rounded-xl border border-white/10`}
                                                >
                                                    {webDesc}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                }

                                {/* Mobile-only key points (the hover reveals above are desktop-only) */}
                                {(subDescription.general || subDescription.web) &&
                                    <div className="sm:hidden mt-3 grid grid-cols-1 gap-2">
                                        {[...(subDescription.general || []), ...(subDescription.web || [])].map((desc, index) => (
                                            <p
                                                key={index}
                                                className="p-3 font-normal text-sm text-white bg-white/10 backdrop-blur-sm rounded-xl border border-white/10"
                                            >
                                                {desc}
                                            </p>
                                        ))}
                                    </div>
                                }
                            </div>

                            {/* Footer */}
                            <div className="w-full flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
                                {/* Preview Button */}
                                <div className="flex items-center">
                                    {images.mobile &&
                                        <button
                                            onClick={() => setShowMobile(!showMobile)}
                                            className={`px-5 py-2 rounded-md ${showMobile ? 'bg-sand hover:bg-amber-400' : 'bg-midnight hover:bg-gray-500'} hover-animation cursor-pointer`}>
                                            <h2 className="items-center font-medium">
                                                {showMobile ? 'Close Preview' : 'View Application'}
                                            </h2>
                                        </button>
                                    }
                                </div>

                                {/* Demo Link */}
                                <div className="flex gap-4 items-center sm:justify-end">
                                    {links.demo ? (
                                        <a
                                            href={links.demo}
                                            target="_blank"
                                            rel="noreferrer noopener"
                                            className="inline-flex items-center gap-1 font-medium cursor-pointer hover-animation"
                                        >
                                            View Code <img src="assets/arrow-up.svg" className="size-4" />
                                        </a>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 font-medium text-neutral-500">
                                            Repo Coming Soon
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
};

export default ProjectDetails;
