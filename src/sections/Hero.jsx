import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useMediaQuery } from "react-responsive";
import HeroText from "../components/HeroText";
import ParallaxBg from "../components/ParallaxBg";

const BirdScene = lazy(() => import("../components/Bird"));

export default function Hero() {
    const reducedMotion = useMediaQuery({ query: "(prefers-reduced-motion: reduce)" });
    const heroRef = useRef(null);
    const [inView, setInView] = useState(false);
    const [tabVisible, setTabVisible] = useState(false);

    useEffect(() => {
        if (typeof IntersectionObserver === "undefined") {
            setInView(true);
            return;
        }
        const observer = new IntersectionObserver((entries) => {
            setInView(entries[entries.length - 1].isIntersecting);
        });
        observer.observe(heroRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const update = () => setTabVisible(!document.hidden);
        update();
        document.addEventListener("visibilitychange", update);
        return () => document.removeEventListener("visibilitychange", update);
    }, []);

    return (
        <section ref={heroRef} className="relative isolate min-h-dvh overflow-clip text-ink">
            <ParallaxBg animate={tabVisible && !reducedMotion} />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-paper/75 to-transparent" />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-paper/60 to-transparent to-55%" />
            <div className="relative z-10 mx-auto w-full max-w-7xl pt-20 md:pt-40 c-space">
                <HeroText />
            </div>
            {!reducedMotion && (
                <figure aria-hidden="true" className="absolute inset-0">
                    <Suspense fallback={null}>
                        <BirdScene active={tabVisible && inView} />
                    </Suspense>
                </figure>
            )}
        </section>
    );
}
