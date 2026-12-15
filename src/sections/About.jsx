import { useState, useEffect } from "react";
import { Globe } from "../components/Globe";
import WorkAvailability from "../components/WorkAvailability";
import { Frameworks } from "../components/Frameworks";
import ProjectSwitcher from "../components/ProjectSwitcher";

const About = () => {
    const [greeting, setGreeting] = useState("Hello");

    useEffect(() => {
        const getGreeting = () => {
            const hour = new Date().getHours();
            const greetings = {
                morning: ["Good Morning!", "Rise and shine!", "Morning Grind!", "Top of the morning!"],
                afternoon: ["Good Afternoon!", "Hello there!", "Hey there!", "What’s up?"],
                evening: ["Good Evening!", "Evening", "Hey man", "How was your day?"],
                night: ["How’s it going?", "Hello! Night Owl!", "Working Late Huh?"]
            };

            if (hour >= 5 && hour < 12) {
                return greetings.morning[Math.floor(Math.random() * greetings.morning.length)];
            } else if (hour >= 12 && hour < 17) {
                return greetings.afternoon[Math.floor(Math.random() * greetings.afternoon.length)];
            } else if (hour >= 17 && hour < 21) {
                return greetings.evening[Math.floor(Math.random() * greetings.evening.length)];
            } else {
                return greetings.night[Math.floor(Math.random() * greetings.night.length)];
            }
        };

        setGreeting(getGreeting());
    }, []);

    return (
        <section className="c-space section-spacing">
            <h2 className="text-heading text-left">About me</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12 relative">
                {/* Name and Description */}
                <div className="well grid-1 flex items-end p-6 text-left">
                    <img
                        src="assets/great-wave.jpg"
                        alt="The Great Wave off Kanagawa"
                        className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none select-none"
                    />
                    <div
                        className="absolute inset-0 bg-gradient-to-t from-paper/95 via-paper/55 to-transparent pointer-events-none"
                        aria-hidden="true"
                    />
                    <div className="relative z-10 text-left">
                        <p className="headtext font-semibold text-ink">{greeting}</p>
                    </div>
                </div>
                {/* Selected projects */}
                <div className="well grid-2 text-left">
                    <ProjectSwitcher />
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