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
        <section className="relative isolate min-h-dvh overflow-clip text-ink">
            <ParallaxBg animate={visible && !reducedMotion} />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-paper/75 to-transparent" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-paper/60 to-transparent to-55%" />
            <div className="relative z-10 mx-auto w-full max-w-7xl pt-20 md:pt-40 c-space">
                <HeroText />
            </div>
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
