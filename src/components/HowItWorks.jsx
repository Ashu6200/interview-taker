'use client';

import React, { useRef, useState } from 'react';
import {
    motion,
    AnimatePresence,
    useScroll,
    useTransform,
    useSpring,
    useMotionValueEvent,
} from 'framer-motion';

const STEPS = [
    {
        step: '01',
        badge: 'Interview Setup',
        title: 'Design Your Interview',
        description:
            'Select the target role, define required competencies, and configure your assessment criteria. Choose from our library of 50+ role-specific templates or build a custom interview workflow tailored to your hiring standards.',

        detail: 'Average setup time: 4 minutes',

        image: '/step-1.webp',

        color: '#18181b',

        icon: (
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            >
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
        ),

        bullets: [
            'Choose from 50+ role-specific interview templates',
            'Customize competencies and evaluation criteria',
            'Build fully tailored interview workflows',
            'Launch interview configurations in minutes',
        ],
    },

    {
        step: '02',
        badge: 'Candidate Access',
        title: 'Invite Candidates',

        description:
            'Generate a unique interview link and share it via email, SMS, or directly through your ATS. Candidates can complete the interview at their convenience—no scheduling coordination required.',

        detail: 'Integrates with 40+ ATS platforms',

        image: '/step-2.webp',

        color: '#27272a',

        icon: (
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            >
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
            </svg>
        ),

        bullets: [
            'Share interviews through email or SMS',
            'Works with major ATS platforms',
            'No calendar scheduling required',
            'Candidate-friendly self-paced experience',
        ],
    },

    {
        step: '03',
        badge: 'AI Interviewer',

        title: 'AI Conducts the Interview',

        description:
            'Our conversational AI meets each candidate in a natural, structured dialogue. It adapts questioning depth in real-time, probes for specifics, and evaluates responses against your rubric—all while maintaining a warm, professional tone.',

        detail: 'Average interview duration: 25 minutes',

        image: '/step-3.webp',

        color: '#3f3f46',

        icon: (
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            >
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
        ),

        bullets: [
            'Real-time adaptive questioning',
            'Deep competency evaluation',
            'Natural conversational experience',
            'Consistent structured interviews',
        ],
    },

    {
        step: '04',
        badge: 'Decision Engine',

        title: 'Review & Decide',

        description:
            'Access comprehensive results including full transcripts, skill-by-skill scoring, candidate rankings, and AI-generated hiring recommendations. Make confident decisions backed by structured, comparable data across your entire pipeline.',

        detail: 'Results available within 30 seconds',

        image: '/step-4.webp',

        color: '#52525b',

        icon: (
            <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
            >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
        ),

        bullets: [
            'Full interview transcripts',
            'Candidate ranking system',
            'AI-powered hiring recommendations',
            'Instant evaluation reports',
        ],
    },
];

const N = STEPS.length;

export default function HowItWorks() {
    const containerRef = useRef(null);

    const [active, setActive] = useState(0);

    const { scrollYProgress: rawProgress } = useScroll({
        target: containerRef,
        offset: ['start 40%', 'end 70%'],
    });

    const scrollYProgress = useSpring(rawProgress, {
        damping: 30,
        stiffness: 200,
    });

    useMotionValueEvent(scrollYProgress, 'change', latest => {
        const idx = Math.min(
            N - 1,
            Math.max(0, Math.floor(latest * N))
        );

        setActive(idx);
    });

    const bar0 = useTransform(scrollYProgress, [0, 0.25], ['0%', '100%']);
    const bar1 = useTransform(scrollYProgress, [0.25, 0.5], ['0%', '100%']);
    const bar2 = useTransform(scrollYProgress, [0.5, 0.75], ['0%', '100%']);
    const bar3 = useTransform(scrollYProgress, [0.75, 1], ['0%', '100%']);

    const bars = [bar0, bar1, bar2, bar3];

    return (
        <section
            ref={containerRef}
            id="how-it-works"
            className="relative bg-white py-12 px-6 md:px-12 lg:px-20 font-dm"
        >
            <div className="max-w-7xl mx-auto">


                <div className="text-start  mb-20">

                    <h2 className="max-w-5xl text-start text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 leading-[1.15] mb-6">
                        From Setup to Hire{" "}
                        <span className="text-gradient">In Four Steps</span>
                    </h2>

                    <p className="my-4 max-w-2xl text-start text-sm lg:text-base font-normal text-neutral-500">
                        No complex integrations. No training required.
                        Your AI interviewer is operational in under five minutes.
                    </p>

                </div>

                <div className="grid lg:grid-cols-2 gap-24">


                    <div>

                        {STEPS.map((step, i) => {

                            const activeStep = active === i;
                            const completed = i < active;

                            return (
                                <div
                                    key={i}
                                    className="relative flex gap-6 py-12 border-b border-neutral-200"
                                >
                                    <div className="relative w-[2px]">

                                        <div className="absolute inset-0 bg-neutral-200" />

                                        <motion.div
                                            className="absolute top-0 left-0 w-full"
                                            style={{
                                                height: bars[i],
                                                background: step.color
                                            }}
                                        />

                                        <motion.div
                                            className="absolute -left-[3px] top-2 w-2 h-2 rounded-full"
                                            animate={{
                                                scale: activeStep ? 1.5 : 1,
                                                backgroundColor:
                                                    activeStep || completed
                                                        ? step.color
                                                        : '#D4D4D8'
                                            }}
                                        />
                                    </div>

                                    <div className="flex-1">

                                        <div className="flex items-center gap-3 mb-5">

                                            <div
                                                className="w-10 h-10 rounded-xl flex items-center justify-center"
                                                style={{
                                                    background:
                                                        activeStep
                                                            ? `${step.color}15`
                                                            : '#F5F5F5'
                                                }}
                                            >
                                                {step.icon}
                                            </div>

                                            <span
                                                className="text-xs font-bold tracking-[0.18em]"
                                                style={{ color: step.color }}
                                            >
                                                STEP {step.step}
                                            </span>

                                        </div>

                                        <h3 className="font-sora text-xl font-bold text-neutral-900 mb-4">
                                            {step.title}
                                        </h3>

                                        <p className="text-sm text-neutral-500 mb-6">
                                            {step.description}
                                        </p>

                                        <ul className="space-y-3 mb-6">

                                            {step.bullets.map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-center gap-3 text-sm text-neutral-600"
                                                >
                                                    <div
                                                        className="w-1.5 h-1.5 rounded-full"
                                                        style={{ background: step.color }}
                                                    />
                                                    {item}
                                                </li>
                                            ))}

                                        </ul>

                                        <div
                                            className="inline-flex items-center gap-2 text-sm font-semibold"
                                            style={{ color: step.color }}
                                        >
                                            {step.detail}
                                        </div>

                                    </div>
                                </div>
                            );
                        })}
                    </div>


                    <div className="hidden lg:block">

                        <div className="sticky top-32">

                            <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-xl">

                                <div className="relative h-[650px]">

                                    <AnimatePresence mode="wait">

                                        <motion.img
                                            key={STEPS[active].image}
                                            src={STEPS[active].image}
                                            alt={STEPS[active].title}
                                            className="absolute inset-0 w-full h-full object-cover"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={{ duration: 0.45 }}
                                        />

                                    </AnimatePresence>

                                    <div className="absolute bottom-6 left-6">

                                        <div className="bg-white/90 backdrop-blur-xl px-4 py-2 rounded-full border">

                                            <span
                                                className="text-sm font-semibold"
                                                style={{
                                                    color: STEPS[active].color
                                                }}
                                            >
                                                {STEPS[active].badge}
                                            </span>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}