'use client'
import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

function AnimatedCounter({ target, suffix = "", decimals = 0 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;
                    const duration = 2200;
                    const startTime = performance.now();

                    const animate = (currentTime) => {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        // Cubic ease-out for natural deceleration
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const value = eased * target;
                        setCount(decimals > 0 ? parseFloat(value.toFixed(decimals)) : Math.floor(value));
                        if (progress < 1) requestAnimationFrame(animate);
                    };
                    requestAnimationFrame(animate);
                }
            },
            { threshold: 0.4 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [target, decimals]);

    return (
        <span ref={ref}>
            {decimals > 0 ? count.toFixed(decimals) : count.toLocaleString()}{suffix}
        </span>
    );
}

export default function Stats() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

    const stats = [
        {
            value: 10000,
            suffix: "+",
            label: "AI Interviews Completed",
            sublabel: "Across 50+ industries worldwide",
        },
        {
            value: 80,
            suffix: "%",
            label: "Average Time Saved",
            sublabel: "On candidate screening workflows",
        },
        {
            value: 4.8,
            suffix: "/5",
            label: "Customer Satisfaction",
            sublabel: "Based on 500+ verified reviews",
            decimals: 1,
        },
        {
            value: 50,
            suffix: "+",
            label: "Enterprise Customers",
            sublabel: "From startups to Fortune 500",
        },
    ];

    return (
        <section ref={sectionRef} className="relative py-20 md:py-24 px-[var(--container-pad)] bg-white font-dm overflow-hidden">
            {/* Animated ambient gradient orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-black/[0.02] blur-[100px]" style={{ animation: 'float-gentle 8s ease-in-out infinite' }} />
                <div className="absolute bottom-[-30%] right-[-5%] w-[400px] h-[400px] rounded-full bg-black/[0.02] blur-[80px]" style={{ animation: 'float-slow 10s ease-in-out infinite' }} />
                <div className="absolute top-[10%] right-[20%] w-[200px] h-[200px] rounded-full bg-black/[0.01] blur-[60px]" style={{ animation: 'float-gentle 6s ease-in-out infinite reverse' }} />
            </div>

            {/* Subtle grid pattern */}
            <div className="absolute inset-0 opacity-[0.4] pointer-events-none"
                style={{
                    backgroundImage: 'linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)',
                    backgroundSize: '64px 64px',
                }}
            />

            <div className="relative z-10 max-w-[var(--container-max)] mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6">
                    {stats.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 24 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                            className="text-center group"
                        >
                            {/* Stat number */}
                            <div className="font-sora text-[clamp(2.2rem,5vw,3.2rem)] font-extrabold text-[var(--text-primary)] mb-2 tracking-[-0.03em] leading-none">
                                <AnimatedCounter
                                    target={s.value}
                                    suffix={s.suffix}
                                    decimals={s.decimals || 0}
                                />
                            </div>

                            {/* Subtle divider */}
                            <div className="w-8 h-[2px] rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent-indigo)] mx-auto mb-3 group-hover:w-12 transition-all duration-400" />

                            {/* Label */}
                            <p className="text-[14px] text-[var(--text-secondary)] font-semibold mb-1">{s.label}</p>
                            <p className="text-[12px] text-[var(--text-muted)] font-normal">{s.sublabel}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
