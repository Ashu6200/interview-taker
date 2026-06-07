'use client'
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Footer() {
    const footerRef = useRef(null);
    const isInView = useInView(footerRef, { once: true, margin: "-40px" });

    const footerLinks = {
        Product: [
            { label: "Features", href: "#features" },
            { label: "How It Works", href: "#how-it-works" },
            { label: "Pricing", href: "#" },
            { label: "Integrations", href: "#" },
            { label: "API Documentation", href: "#" },
        ],
        Resources: [
            { label: "Blog", href: "#" },
            { label: "Case Studies", href: "#" },
            { label: "Help Center", href: "#" },
            { label: "Webinars", href: "#" },
            { label: "Changelog", href: "#" },
        ],
        Company: [
            { label: "About Us", href: "#" },
            { label: "Careers", href: "#" },
            { label: "Contact", href: "#" },
            { label: "Partners", href: "#" },
        ],
        Legal: [
            { label: "Privacy Policy", href: "#" },
            { label: "Terms of Service", href: "#" },
            { label: "Security", href: "#" },
            { label: "GDPR", href: "#" },
        ],
    };

    return (
        <footer ref={footerRef} className="bg-white text-[var(--text-secondary)] border-t border-[var(--border-light)] font-dm relative overflow-hidden">
            <div className="max-w-[var(--container-max)] mx-auto px-[var(--container-pad)] pt-16 pb-10">
                <div className="grid grid-cols-2 md:grid-cols-6 gap-10 md:gap-8 mb-14">
                    {/* Brand column */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="col-span-2"
                    >
                        <div className="flex items-center gap-2.5 mb-5">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-black to-slate-700 flex items-center justify-center text-white shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                                    <line x1="12" y1="19" x2="12" y2="22" />
                                </svg>
                            </div>
                            <span className="text-[16px] font-bold text-[var(--text-primary)] tracking-[-0.02em]">AI Interviewer</span>
                        </div>
                        <p className="text-[13px] text-[var(--text-muted)] leading-[1.75] mb-7 max-w-[260px]">
                            The AI-powered interviewing platform that helps modern hiring teams screen, evaluate, and hire exceptional talent—faster and fairer.
                        </p>

                        {/* Newsletter mini */}
                        <div className="mb-6">
                            <p className="text-[12px] text-[var(--text-muted)] font-semibold mb-3 uppercase tracking-[0.08em]">Stay Updated</p>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-[13px] text-[var(--text-primary)] placeholder:text-slate-400 outline-none focus:border-[var(--primary)]/50 focus:bg-white transition-all duration-200"
                                />
                                <button className="px-4 py-2.5 rounded-lg bg-black text-white text-[12px] font-semibold shrink-0 hover:bg-zinc-800 hover:shadow-[0_2px_12px_rgba(0,0,0,0.15)] transition-all duration-200 cursor-pointer">
                                    Subscribe
                                </button>
                            </div>
                        </div>

                        {/* Social */}
                        <div className="flex gap-2.5">
                            {[
                                { label: "LinkedIn", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0h.003z" },
                                { label: "X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                                { label: "YouTube", path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
                            ].map((social) => (
                                <a
                                    key={social.label}
                                    href="#"
                                    aria-label={social.label}
                                    className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200/60 flex items-center justify-center hover:bg-slate-100 hover:border-slate-300 transition-all duration-200 group/icon"
                                >
                                    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="text-slate-400 group-hover/icon:text-slate-700 transition-colors duration-200">
                                        <path d={social.path} />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([category, links], i) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 16 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.1 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <h4 className="text-[12px] font-bold text-[var(--text-primary)] uppercase tracking-[0.1em] mb-5">{category}</h4>
                            <ul className="list-none p-0 m-0 flex flex-col gap-3">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <a href={link.href} className="text-[13.5px] text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors duration-200">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-[var(--border-light)] flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-[12px] text-[var(--text-muted)]">
                        © {new Date().getFullYear()} AI Interviewer. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <span className="flex items-center gap-2 text-[12px] text-[var(--text-muted)] font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                            All systems operational
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
