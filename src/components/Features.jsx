'use client'
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Features() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

    const features = [
        {
            title: "Conversational AI Interviewer",
            desc: "Our AI doesn't just read questions from a script. It conducts dynamic, natural conversations—adjusting tone, probing deeper on vague answers, and creating a candidate experience indistinguishable from a skilled human interviewer.",
            colSpan: "lg:col-span-4",
            borderClasses: "border-b lg:border-r",
        },
        {
            title: "Adaptive Follow-Up Questioning",
            desc: "When a candidate gives a partial answer, the AI generates contextual follow-ups in real time—asking about the tech stack, challenges, and outcomes—just like a senior interviewer would.",
            colSpan: "lg:col-span-2",
            borderClasses: "border-b",
        },
        {
            title: "Multi-Dimensional Skill Assessment",
            desc: "Evaluate technical depth, behavioral competencies, domain expertise, and cultural fit within a single interview session using validated assessment frameworks.",
            colSpan: "lg:col-span-3",
            borderClasses: "border-b lg:border-r",
        },
        {
            title: "Instant Structured Reports",
            desc: "Within seconds of completion, receive detailed transcripts, skill-by-skill breakdowns, comparative rankings, and an evidence-backed hire/no-hire recommendation.",
            colSpan: "lg:col-span-3",
            borderClasses: "border-b",
        },
        {
            title: "Video & Voice Intelligence",
            desc: "AI analyzes vocal tonality, speech clarity, confidence patterns, and presentation quality to give recruiters a complete picture beyond just the words spoken.",
            colSpan: "lg:col-span-3",
            borderClasses: "lg:border-r",
        },
        {
            title: "Enterprise Interview Library",
            desc: "50+ role-specific templates covering engineering, product, sales, customer success, leadership, and more—each built with validated competency frameworks.",
            colSpan: "lg:col-span-3",
            borderClasses: "",
        },
    ];

    return (
        <section
            id="features"
            ref={sectionRef}
            className="relative py-12  px-6 md:px-12 lg:px-20 bg-white font-dm overflow-hidden"
        >
            <div className="relative z-10 max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className=" mb-12"
                >
                    <h2 className="max-w-5xl text-start text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 leading-[1.15]">
                        A Complete Interviewing Engine{" "}
                        <span className="text-gradient">Built for Scale</span>
                    </h2>
                    <p className="my-4 max-w-2xl text-start text-sm lg:text-base font-normal text-neutral-500">
                        Six deeply integrated capabilities that transform how modern teams evaluate talent—from first screen to final decision.
                    </p>
                </motion.div>

                {/* Bento Grid */}
                <div className="relative">
                    <div className="grid grid-cols-1 lg:grid-cols-6 rounded-xl xl:border border-neutral-200 overflow-hidden">
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 32 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{
                                    duration: 0.6,
                                    delay: i * 0.1,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className={`group relative overflow-hidden p-6 sm:p-8 col-span-1 ${f.colSpan} ${f.borderClasses} border-neutral-200`}
                            >
                                {/* Text Content */}
                                <p className="mx-auto max-w-5xl text-left text-xl tracking-tight text-neutral-900 md:text-2xl md:leading-snug font-sora font-semibold">
                                    {f.title}
                                </p>
                                <p className="text-sm font-normal text-neutral-500 mx-0 my-2 max-w-sm text-left md:text-sm leading-relaxed">
                                    {f.desc}
                                </p>

                                {/* Image Placeholder Area */}
                                <div className="h-full w-full mt-4">
                                    <div className="relative flex h-48 md:h-60 gap-10">
                                        <div className="mx-auto h-full w-full rounded-lg bg-neutral-100 border border-neutral-200/60 overflow-hidden">
                                            <div className="flex h-full w-full flex-1 flex-col items-center justify-center space-y-3 p-5">
                                                {/* Skeleton placeholder */}
                                                <FeaturePlaceholder index={i} />
                                            </div>
                                        </div>
                                        {/* Gradient fades */}
                                        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 w-full bg-gradient-to-t from-white via-white/80 to-transparent" />
                                        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 w-full bg-gradient-to-b from-white via-transparent to-transparent" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

/* Unique skeleton placeholders per feature to add visual variety */
function FeaturePlaceholder({ index }) {
    const placeholders = [
        // Feature 0 - Conversational AI: chat bubble skeleton
        <div key="0" className="w-full space-y-3">
            <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-neutral-200 shrink-0 animate-pulse" />
                <div className="space-y-2 flex-1">
                    <div className="h-3 bg-neutral-200 rounded-full w-3/4 animate-pulse" />
                    <div className="h-3 bg-neutral-200/70 rounded-full w-1/2 animate-pulse" style={{ animationDelay: '0.1s' }} />
                </div>
            </div>
            <div className="flex items-start gap-3 justify-end">
                <div className="space-y-2 flex-1 flex flex-col items-end">
                    <div className="h-3 bg-neutral-300/60 rounded-full w-2/3 animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <div className="h-3 bg-neutral-300/40 rounded-full w-1/3 animate-pulse" style={{ animationDelay: '0.3s' }} />
                </div>
                <div className="w-8 h-8 rounded-full bg-neutral-300/50 shrink-0 animate-pulse" style={{ animationDelay: '0.15s' }} />
            </div>
            <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-neutral-200 shrink-0 animate-pulse" style={{ animationDelay: '0.25s' }} />
                <div className="space-y-2 flex-1">
                    <div className="h-3 bg-neutral-200 rounded-full w-5/6 animate-pulse" style={{ animationDelay: '0.35s' }} />
                    <div className="h-3 bg-neutral-200/70 rounded-full w-2/5 animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
            </div>
        </div>,

        // Feature 1 - Adaptive Follow-Up: branching tree skeleton
        <div key="1" className="w-full flex flex-col items-center gap-2">
            <div className="w-24 h-6 rounded-md bg-neutral-200 animate-pulse" />
            <div className="w-px h-4 bg-neutral-300/60" />
            <div className="flex gap-6 items-start">
                <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-5 rounded-md bg-neutral-200/80 animate-pulse" style={{ animationDelay: '0.15s' }} />
                    <div className="w-px h-3 bg-neutral-300/40" />
                    <div className="w-12 h-4 rounded-md bg-neutral-200/60 animate-pulse" style={{ animationDelay: '0.3s' }} />
                </div>
                <div className="flex flex-col items-center gap-2">
                    <div className="w-16 h-5 rounded-md bg-neutral-200/80 animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <div className="w-px h-3 bg-neutral-300/40" />
                    <div className="w-12 h-4 rounded-md bg-neutral-200/60 animate-pulse" style={{ animationDelay: '0.35s' }} />
                </div>
            </div>
        </div>,

        // Feature 2 - Multi-Dimensional: radar/bars skeleton
        <div key="2" className="w-full space-y-3 px-2">
            {[85, 60, 92, 45, 78].map((w, j) => (
                <div key={j} className="flex items-center gap-3">
                    <div className="w-16 h-2.5 rounded-full bg-neutral-200/70 shrink-0 animate-pulse" style={{ animationDelay: `${j * 0.08}s` }} />
                    <div className="flex-1 h-3 rounded-full bg-neutral-100 overflow-hidden">
                        <div
                            className="h-full rounded-full bg-neutral-200 animate-pulse"
                            style={{ width: `${w}%`, animationDelay: `${j * 0.1}s` }}
                        />
                    </div>
                </div>
            ))}
        </div>,

        // Feature 3 - Structured Reports: document skeleton
        <div key="3" className="w-full space-y-3 px-1">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-neutral-200 animate-pulse" />
                <div className="space-y-1.5 flex-1">
                    <div className="h-3 bg-neutral-200 rounded-full w-1/2 animate-pulse" />
                    <div className="h-2 bg-neutral-200/60 rounded-full w-1/3 animate-pulse" style={{ animationDelay: '0.1s' }} />
                </div>
            </div>
            <div className="h-px bg-neutral-200/80 w-full" />
            <div className="space-y-2">
                <div className="h-2.5 bg-neutral-200/70 rounded-full w-full animate-pulse" style={{ animationDelay: '0.15s' }} />
                <div className="h-2.5 bg-neutral-200/50 rounded-full w-4/5 animate-pulse" style={{ animationDelay: '0.2s' }} />
                <div className="h-2.5 bg-neutral-200/40 rounded-full w-3/5 animate-pulse" style={{ animationDelay: '0.25s' }} />
            </div>
        </div>,

        // Feature 4 - Video & Voice: waveform skeleton
        <div key="4" className="w-full flex flex-col items-center gap-3">
            <div className="w-16 h-16 rounded-full bg-neutral-200/80 animate-pulse flex items-center justify-center">
                <div className="w-0 h-0 border-l-[10px] border-l-neutral-300 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent ml-1" />
            </div>
            <div className="flex items-end gap-[3px] h-10 w-3/4">
                {[40, 65, 30, 80, 55, 70, 35, 90, 50, 60, 45, 75, 38, 85, 42, 68, 52, 78, 33, 62].map((h, j) => (
                    <div
                        key={j}
                        className="flex-1 rounded-sm bg-neutral-200 animate-pulse"
                        style={{ height: `${h}%`, animationDelay: `${j * 0.05}s` }}
                    />
                ))}
            </div>
            <div className="flex gap-8 mt-1">
                <div className="h-2 w-12 rounded-full bg-neutral-200/60 animate-pulse" />
                <div className="h-2 w-12 rounded-full bg-neutral-200/60 animate-pulse" style={{ animationDelay: '0.1s' }} />
            </div>
        </div>,

        // Feature 5 - Enterprise Library: grid of template cards
        <div key="5" className="w-full grid grid-cols-3 gap-2">
            {[...Array(6)].map((_, j) => (
                <div key={j} className="rounded-md bg-neutral-200/60 p-2 space-y-1.5 animate-pulse" style={{ animationDelay: `${j * 0.08}s` }}>
                    <div className="h-2 bg-neutral-300/50 rounded-full w-3/4" />
                    <div className="h-1.5 bg-neutral-200/80 rounded-full w-full" />
                    <div className="h-1.5 bg-neutral-200/60 rounded-full w-2/3" />
                </div>
            ))}
        </div>,
    ];

    return placeholders[index] || placeholders[0];
}
