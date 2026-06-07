'use client'
import { useRef, Suspense } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";

const ParticleField = dynamic(() => import("@/components/ParticleField"), {
    ssr: false,
    loading: () => null,
});

export default function CTASection() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const scale = useTransform(scrollYProgress, [0, 0.5], [0.92, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.3], [0.6, 1]);

    return (
        <section id="cta" ref={sectionRef} className="py-[var(--section-pad-y)] px-[var(--container-pad)] bg-white font-dm">
            <motion.div
                style={{ scale, opacity }}
                className="max-w-[900px] mx-auto"
            >
                <div className="relative rounded-3xl overflow-hidden bg-white border border-[var(--border-light)] p-12 md:p-16 lg:p-20 min-h-[400px] flex items-center shadow-[0_12px_40px_rgba(0,0,0,0.03)]">
                    {/* WebGL background */}
                    <ParticleField variant="cta" />

                    {/* Ambient gradient orbs */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                        <div className="absolute top-[-30%] right-[-10%] w-[400px] h-[400px] rounded-full bg-black/[0.02] blur-[100px]" style={{ animation: 'float-gentle 7s ease-in-out infinite' }} />
                        <div className="absolute bottom-[-20%] left-[-15%] w-[350px] h-[350px] rounded-full bg-black/[0.01] blur-[80px]" style={{ animation: 'float-slow 9s ease-in-out infinite' }} />
                    </div>

                    {/* Grid overlay */}
                    <div className="absolute inset-0 opacity-[0.4] pointer-events-none"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)',
                            backgroundSize: '48px 48px',
                        }}
                    />

                    <div className="relative z-10 text-center w-full">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-black tracking-widest uppercase mb-6 py-2 px-4 rounded-full bg-black/[0.06] border border-black/[0.1]">
                                <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
                                Get Started Today
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 24 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                            className="font-sora text-[clamp(1.8rem,4vw,2.8rem)] font-bold text-[var(--text-primary)] leading-[1.15] tracking-[-0.03em] mb-6"
                        >
                            Ready to Transform
                            <br />
                            Your Hiring Process?
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="text-[1.05rem] text-[var(--text-secondary)] max-w-[500px] mx-auto leading-[1.75] mb-10"
                        >
                            Join 50+ companies that have already automated their screening process. Start with a free trial—no credit card required, no commitment, fully operational in under five minutes.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="flex gap-4 justify-center flex-wrap"
                        >
                            <button className="py-3.5 px-8 rounded-full bg-black text-white text-[15px] font-semibold cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.15)] transition-all duration-300 hover:-translate-y-[2px] hover:bg-zinc-800 hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)] font-dm">
                                Start Free Trial
                            </button>
                            <button className="py-3.5 px-8 rounded-full border border-slate-200 text-slate-700 text-[15px] font-semibold cursor-pointer transition-all duration-300 hover:bg-slate-50 hover:border-slate-300 font-dm">
                                Schedule Demo →
                            </button>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="mt-8 text-[12px] text-[var(--text-muted)] font-medium"
                        >
                            Free 14-day trial · No credit card required · Cancel anytime
                        </motion.p>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
