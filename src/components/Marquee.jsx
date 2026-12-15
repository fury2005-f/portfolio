import { twMerge } from "tailwind-merge";

export default function Marquee({
    className,
    reverse = false,
    pauseOnHover = false,
    children,
    vertical = false,
    repeat = 4,
    ...props
}) {
    return (
        <div
            {...props}
            className={twMerge(
                "group flex overflow-clip p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)] motion-reduce:flex-wrap",
                vertical ? "flex-col" : "flex-row",
                className
            )}
        >
            {Array(repeat)
                .fill(0)
                .map((_, i) => (
                    <div
                        key={i}
                        aria-hidden={i > 0 ? "true" : undefined}
                        className={twMerge(
                            "flex shrink-0 justify-around [gap:var(--gap)] motion-reduce:animate-none",
                            vertical
                                ? "motion-safe:animate-marquee-vertical flex-col"
                                : "motion-safe:animate-marquee flex-row",
                            pauseOnHover &&
                                "group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]",
                            reverse && "[animation-direction:reverse]",
                            i > 0
                                ? "motion-reduce:hidden"
                                : "motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center"
                        )}
                    >
                        {children}
                    </div>
                ))}
        </div>
    );
}