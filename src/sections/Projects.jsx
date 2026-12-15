import { useState } from "react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { img as MotionImage } from "motion/react-client";
import Project from "../components/Project";
import { myProjects } from "../constants";

const Projects = () => {
    const reduceMotion = useReducedMotion();
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { damping: 20, stiffness: 150 });
    const springY = useSpring(y, { damping: 20, stiffness: 150 });
    const [preview, setPreview] = useState(null);

    const handleMouseMove = (event) => {
        if (reduceMotion || !preview) return;
        x.set(event.clientX + 20);
        y.set(event.clientY - 20);
    };

    return (
        <section onMouseMove={handleMouseMove} className="relative c-space section-spacing">
            <h2 className="text-heading text-ink">My Projects</h2>
            <div className="mt-12 border-t border-rule">
                {myProjects.map((project) => (
                    <Project key={project.id} {...project} setPreview={setPreview} />
                ))}
            </div>
            {preview && !reduceMotion && (
                <MotionImage
                    src={preview}
                    alt=""
                    className="pointer-events-none fixed top-0 left-0 z-50 hidden h-50 w-90 rounded-card object-cover shadow-card md:motion-safe:pointer-fine:block"
                    style={{ x: springX, y: springY }}
                />
            )}
        </section>
    );
};

export default Projects;
