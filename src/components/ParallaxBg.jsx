import { motion as Motion, useScroll, useSpring, useTransform } from "motion/react";

function Mountains({ far = 0, near = 0 }) {
    return (
        <div
            aria-hidden="true"
            className="absolute inset-0 overflow-clip"
            style={{ filter: "hue-rotate(150deg) saturate(0.8) brightness(0.92)" }}
        >
            {[4, 3, 2, 1].map((layer) => (
                <Motion.div
                    key={layer}
                    className="absolute inset-0 bg-cover bg-bottom"
                    style={{
                        backgroundImage: `url(/assets/background-tempt-${layer}.png)`,
                        y: layer === 3 ? far : layer === 2 ? near : 0,
                    }}
                />
            ))}
        </div>
    );
}

function MovingMountains() {
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { damping: 50 });
    const far = useTransform(progress, [0, 0.5], ["0%", "70%"]);
    const near = useTransform(progress, [0, 0.5], ["0%", "30%"]);
    return <Mountains far={far} near={near} />;
}

export default function ParallaxBg({ animate }) {
    return animate ? <MovingMountains /> : <Mountains />;
}
