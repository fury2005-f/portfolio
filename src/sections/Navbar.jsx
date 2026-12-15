import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#work", label: "Work" },
    { href: "#experiences", label: "Experience" },
    { href: "#contact", label: "Contact" },
];

// Navigation Component
function Navigation({ onNavClick }) {
    const handleClick = (e, href) => {
        e.preventDefault();
        const targetId = href.substring(1); // Remove the # symbol
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            const prefersReducedMotion = Boolean(
                window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
            );
            targetElement.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start",
            });
        }

        // Call the callback to close mobile menu
        if (onNavClick) onNavClick();
    };

    return (
        <ul className="nav-ul">
            {NAV_ITEMS.map(({ href, label }) => (
                <li key={href} className="nav-li">
                    <a
                        className="nav-link px-2 max-sm:w-full max-sm:px-0"
                        href={href}
                        onClick={(e) => handleClick(e, href)}
                    >
                        {label}
                    </a>
                </li>
            ))}
        </ul>
    );
}

const Navbar = () => {
    // Burger Menu State
    const [isOpen, setIsOpen] = useState(false);
    const toggleButtonRef = useRef(null);

    // Navigation Menu Handler
    const handleNavClick = () => {
        setIsOpen(false);
    };

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setIsOpen(false);
                toggleButtonRef.current?.focus();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen]);

    return (
        <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-rule bg-paper">
            <div className="mx-auto c-space max-w-7xl">
                {/* Header */}
                <div className="flex items-center justify-between py-2">
                    {/* Navigation Title */}
                    <a
                        href="/"
                        className="inline-flex min-h-11 items-center text-xl font-semibold text-ink hover:text-accent"
                    >
                        Bharath S
                    </a>
                    {/* Burger Menu Button */}
                    <button
                        ref={toggleButtonRef}
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-expanded={isOpen}
                        aria-controls="mobile-navigation"
                        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                        className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center text-ink hover:text-accent sm:hidden"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            aria-hidden="true"
                            className="h-6 w-6"
                        >
                            {isOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18 18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5"
                                />
                            )}
                        </svg>
                    </button>
                    {/* Navigation Links */}
                    <nav aria-label="Primary" className="hidden sm:flex">
                        <Navigation onNavClick={handleNavClick} />
                    </nav>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div
                    id="mobile-navigation"
                    className="border-t border-rule bg-paper sm:hidden"
                >
                    <nav aria-label="Mobile" className="py-3">
                        <Navigation onNavClick={handleNavClick} />
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Navbar;
