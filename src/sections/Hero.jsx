import { lazy, Suspense, useEffect, useState } from "react";
import { useMediaQuery } from "react-responsive";
import HeroText from "../components/HeroText";
import ParallaxBg from "../components/ParallaxBg";

const BirdScene = lazy(() => import("../components/Bird"));

export default function Hero() {
    const reducedMotion = useMediaQuery({ query: "(prefers-reduced-motion: reduce)" });
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const update = () => setVisible(!document.hidden);
        update();
        document.addEventListener("visibilitychange", update);
        return () => document.removeEventListener("visibilitychange", update);
    }, []);

    return (
        <section className="relative isolate flex min-h-dvh items-start justify-center overflow-clip text-ink md:justify-start c-space">
            <ParallaxBg animate={visible && !reducedMotion} />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-paper/75 via-transparent to-transparent" />
            <div aria-hidden="true" className="absolute inset-0 bg-paper/70 md:bg-transparent md:bg-linear-to-r md:from-paper/75 md:via-paper/70 md:to-transparent" />
            <HeroText />
            {!reducedMotion && visible && (
                <figure aria-hidden="true" className="absolute inset-0">
                    <Suspense fallback={null}>
                        <BirdScene />
                    </Suspense>
                </figure>
            )}
        </section>
    );
}
