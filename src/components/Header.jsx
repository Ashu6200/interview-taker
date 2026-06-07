'use client'
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeLink, setActiveLink] = useState("#");

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Track active section
    useEffect(() => {
        const sections = ["features", "how-it-works", "testimonials", "faq"];
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveLink(`#${entry.target.id}`);
                    }
                });
            },
            { rootMargin: "-40% 0px -55% 0px" }
        );

        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    // Close mobile menu on resize
    useEffect(() => {
        const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const navLinks = [
        {
            label: "Home",
            href: "#",
            icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
            ),
        },
        {
            label: "Features",
            href: "#features",
            icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                    <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
                </svg>
            ),
        },
        {
            label: "How It Works",
            href: "#how-it-works",
            icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
            ),
        },
        {
            label: "Testimonials",
            href: "#testimonials",
            icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
            ),
        },
        {
            label: "FAQ",
            href: "#faq",
            icon: (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
            ),
        },
    ];

    const isActive = (href) => {
        if (href === "#") return activeLink === "#" || (!activeLink.includes("features") && !activeLink.includes("how-it-works") && !activeLink.includes("testimonials") && !activeLink.includes("faq"));
        return activeLink === href;
    };

    return (
        <motion.header
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 pointer-events-none font-dm"
        >
            <nav className="pointer-events-auto inline-flex items-center gap-1 py-1.5 px-2 rounded-full bg-white border border-slate-200/40 shadow-[0_8px_30px_rgba(0,0,0,0.03)] backdrop-filter backdrop-blur-md">
                {navLinks.map((link) => {
                    const active = isActive(link.href);
                    return (
                        <a
                            key={link.label}
                            href={link.href}
                            className={`relative flex items-center gap-2 text-[13px] font-semibold px-4 py-2 rounded-full transition-all duration-300 ${active
                                ? "bg-black text-white shadow-[0_2px_10px_rgba(0,0,0,0.12)]"
                                : "text-black/80 hover:text-slate-900 hover:bg-slate-50"
                                }`}
                            onClick={() => setActiveLink(link.href)}
                        >
                            <span className={`transition-colors duration-300 ${active ? "text-white" : "text-slate-400"}`}>
                                {link.icon}
                            </span>
                            <span className="hidden sm:inline">{link.label}</span>
                        </a>
                    );
                })}
            </nav>

            {/* Mobile hamburger (visible only on very small screens where pill gets cramped) */}
            <button
                className="pointer-events-auto sm:hidden fixed top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-md border border-slate-200/50 shadow-[0_4px_16px_rgba(0,0,0,0.04)] cursor-pointer"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
            >
                <div className="w-4 h-3.5 relative flex flex-col justify-between">
                    <span className={`block w-full h-[1.5px] rounded-full bg-slate-700 transition-all duration-300 origin-center ${mobileOpen ? "rotate-45 translate-y-[5px]" : ""}`} />
                    <span className={`block w-full h-[1.5px] rounded-full bg-slate-700 transition-all duration-200 ${mobileOpen ? "opacity-0" : ""}`} />
                    <span className={`block w-full h-[1.5px] rounded-full bg-slate-700 transition-all duration-300 origin-center ${mobileOpen ? "-rotate-45 -translate-y-[5px]" : ""}`} />
                </div>
            </button>

            {/* Mobile dropdown */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="pointer-events-auto sm:hidden fixed top-16 right-4 w-[200px] rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/60 shadow-lg overflow-hidden"
                    >
                        <div className="p-3 flex flex-col gap-0.5">
                            {navLinks.map((link, i) => {
                                const active = isActive(link.href);
                                return (
                                    <motion.a
                                        key={link.label}
                                        href={link.href}
                                        initial={{ x: -12, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: i * 0.04, duration: 0.25 }}
                                        className={`flex items-center gap-3 text-[14px] font-semibold py-2.5 px-3 rounded-xl transition-colors ${active ? "text-black bg-slate-100" : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"}`}
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        <span className={active ? "text-black" : "text-slate-400"}>{link.icon}</span>
                                        {link.label}
                                    </motion.a>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
