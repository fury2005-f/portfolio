import { useMemo } from "react";
import { mySocials } from "../constants";

const Footer = () => {
    const currentYear = useMemo(() => new Date().getFullYear(), []);

    return (
        <section className="flex flex-wrap items-center justify-between gap-5 pb-6 text-neutral-400 c-space">
            <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
            <div className="flex gap-2">
                <p>Bengaluru, India</p>
                <p>|</p>
                <p>Open to opportunities</p>
            </div>
            <div className="flex gap-3">
                {mySocials.map((social, index) => (
                    <a href={social.href} key={index}>
                        <img src={social.icon} className="w-6 h-6" alt={social.name} />
                    </a>
                ))}
            </div>
            <p>© {currentYear} Bharath S · Zenith. All rights reserved.</p>
        </section>
    )
};

export default Footer;