import { Globe } from "../components/Globe";
import WorkAvailability from "../components/WorkAvailability";
import { Frameworks } from "../components/Frameworks";
import { experiences } from "../constants";

const About = () => {
    const education = experiences[0];
    const hackathons = experiences.slice(1, 3);

    return (
        <section className="c-space section-spacing">
            <h2 className="text-heading text-left">About me</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12 relative">
                {/* Education */}
                <div className="well grid-1 flex flex-col justify-start gap-2 md:gap-6 p-6 text-left">
                    <div>
                        <h3 className="headtext font-semibold text-ink">{education.title}</h3>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm text-muted">
                            <span>{education.job}</span>
                            <span>{education.date}</span>
                        </div>
                    </div>
                    <div className="space-y-1.5 md:space-y-4 text-sm leading-tight md:text-base md:leading-relaxed text-ink-2">
                        <p>{education.contents[0]}</p>
                        <p>{education.contents[1]}</p>
                    </div>
                </div>
                {/* Hackathons */}
                <div className="well grid-2 flex flex-col justify-center p-6 text-left">
                    <ul>
                        {hackathons.map((item, index) => (
                            <li
                                key={item.title}
                                className={index > 0 ? "mt-4 border-t border-rule pt-4" : undefined}
                            >
                                <h3 className="text-lg md:text-xl font-semibold text-ink">
                                    {item.title}
                                </h3>
                                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm text-muted">
                                    <span>{item.job}</span>
                                    <span>{item.date}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                {/* Location and Remote Work */}
                <div className="well grid-3 p-6 text-left">
                    <div className="relative z-10 w-[50%] sm:w-[45%]">
                        <h3 className="headtext font-semibold text-ink">Where I’m Based</h3>
                        <p className="subtext">Bengaluru, India, working with teams anywhere.</p>
                    </div>
                    <figure className="absolute left-[30%] top-[10%]">
                        <Globe />
                    </figure>
                </div>
                {/* Work Availability */}
                <div className="well grid-4 p-6 text-left">
                    <WorkAvailability />
                </div>
                {/* Tech Stack */}
                <div className="well grid-5 flex items-end p-6 text-left">
                    <div className="relative z-10 w-[55%] md:w-[50%]">
                        <h3 className="headtext font-semibold text-ink">My Tech Stack</h3>
                        <p className="subtext">The languages and tools I reach for across full-stack web, REST APIs, cloud, and machine learning.</p>
                    </div>
                    <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
                        <Frameworks />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;