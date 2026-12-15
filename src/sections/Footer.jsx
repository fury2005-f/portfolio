import { useMemo } from "react";
import { mySocials } from "../constants";

const Footer = () => {
    const currentYear = useMemo(() => new Date().getFullYear(), []);

    return (
        <footer className="c-space pb-6 text-sm text-muted text-left">
            <div className="flex flex-wrap items-center justify-between gap-5 border-t border-rule pt-6">
                <div className="flex flex-wrap items-center gap-2">
                    <p>Bengaluru, India</p>
                    <span className="text-muted" aria-hidden="true">|</span>
                    <p>Open to opportunities</p>
                </div>
                <div className="flex items-center gap-1">
                    {mySocials.map((social, index) => (
                        <a
                            href={social.href}
                            key={index}
                            aria-label={social.name}
                            className="inline-flex size-11 items-center justify-center rounded-pill transition-opacity duration-200 hover:opacity-80 active:opacity-75"
                        >
                            <img src={social.icon} className="w-6 h-6" alt="" aria-hidden="true" />
                        </a>
                    ))}
                </div>
                <p>© {currentYear} Bharath S, Zenith. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;