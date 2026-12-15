import { OrbitingCircles } from "./OrbitingCircles";

export function Frameworks() {
    const skills = ["python", "java", "javascript", "react", "spring", "flask", "tailwindcss", "amazonwebservices", "mysql", "mongodb", "git", "github"];
    
    return (
        <div className="relative flex h-[15rem] w-full flex-col items-center justify-center">
            <OrbitingCircles iconSize={40}>
                {skills.map((skill, index) => (
                    <Icon key={index} alt={skill} src={`assets/logos/${skill}.svg`} />
                ))}
            </OrbitingCircles>
            <OrbitingCircles iconSize={25} radius={100} reverse speed={2}>
                {skills.reverse().map((skill, index) => (
                    <Icon key={index} alt={skill} src={`assets/logos/${skill}.svg`} />
                ))}
            </OrbitingCircles>
        </div>
    );
};

const Icon = ({ src, alt }) => (
    <img src={src} alt={alt} className="size-full" />
)
