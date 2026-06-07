'use client';

import React, { forwardRef, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { AnimatedBeam } from "./ui/animated-beam";
import {
    HoverCard,
    HoverCardTrigger,
    HoverCardContent,
} from "./ui/hover-card";
import {
    CalendarX,
    UserX,
    BarChart3,
    Users,
    Bot,
    Cpu,
    CheckCircle2,
    TrendingUp,
    Sparkles,
} from "lucide-react";

const Node = forwardRef(({ className, children, title, shortDesc, desc, align = 'center', variant = 'problem' }, ref) => {
    const isCenter = align === 'center';
    const isRight = align === 'right';
    const isProblem = variant === 'problem';

    const cardContent = (
        <div
            ref={ref}
            className={cn(
                "z-10 flex items-center gap-3.5 rounded-2xl backdrop-blur-md transition-all duration-300 group cursor-default",
                // Shared card base — both sides use icon-left, text-right layout
                !isCenter && "p-3.5 w-[340px] h-[88px] bg-white border border-neutral-200/70 shadow-[0_2px_12px_-3px_rgba(0,0,0,0.06)] flex-row text-left",
                !isCenter && isProblem && "hover:border-red-300/70 hover:shadow-[0_4px_24px_-4px_rgba(239,68,68,0.12)]",
                !isCenter && !isProblem && "hover:border-neutral-400/70 hover:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.1)]",
                isCenter && "flex-col text-center justify-center p-6 w-[200px] h-[200px] bg-black border-2 border-neutral-900  shadow-[0_0_40px_-8px_rgba(0,0,0,0.12)] rounded-[28px]",
                className
            )}
        >
            <div className={cn(
                "flex items-center justify-center shrink-0 transition-all duration-300",
                isCenter
                    ? "size-14 bg-neutral-900 text-white rounded-2xl"
                    : "size-10 rounded-xl",
                !isCenter && isProblem && "bg-red-50 group-hover:bg-red-100/80",
                !isCenter && !isProblem && "bg-neutral-100 group-hover:bg-neutral-200/70",
            )}>
                {children}
            </div>

            {!isCenter && (
                <div className={cn("flex flex-col min-w-0 flex-1 gap-0.5")}>
                    <h4 className="text-[13px] font-semibold text-neutral-900 leading-tight tracking-[-0.01em]">{title}</h4>
                    <p className="text-[11.5px] text-neutral-500 leading-[1.5] line-clamp-2">{shortDesc}</p>
                </div>
            )}

            {isCenter && (
                <div className="flex flex-col items-center mt-1">
                    <h4 className="text-[14px] font-bold text-white tracking-tight leading-none">{title}</h4>
                    <span className="text-[9px] text-white font-semibold tracking-[0.15em] uppercase mt-2">Core Engine</span>
                </div>
            )}
        </div>
    );

    if (!desc || isCenter) {
        return cardContent;
    }

    return (
        <HoverCard openDelay={180} closeDelay={80}>
            <HoverCardTrigger asChild>
                {cardContent}
            </HoverCardTrigger>
            <HoverCardContent
                side={isRight ? "left" : "right"}
                align="center"
                sideOffset={14}
                className="w-[300px] p-0 overflow-hidden border-0 ring-0 shadow-[0_25px_60px_-12px_rgba(0,0,0,0.18),0_0_0_1px_rgba(0,0,0,0.04)] rounded-xl bg-white"
            >
                <div className={cn(
                    "h-[3px] w-full",
                    isProblem
                        ? "bg-gradient-to-r from-red-400 via-red-500 to-rose-400"
                        : "bg-gradient-to-r from-neutral-600 via-neutral-800 to-neutral-600"
                )} />

                <div className="p-4 pt-3.5">
                    <div className="flex items-center gap-2.5 mb-2.5">
                        <div className={cn(
                            "flex size-7 items-center justify-center rounded-lg shrink-0",
                            isProblem ? "bg-red-50" : "bg-neutral-100"
                        )}>
                            {React.Children.map(children, child =>
                                React.isValidElement(child)
                                    ? React.cloneElement(child, { className: "w-4 h-4" })
                                    : child
                            )}
                        </div>
                        <h4 className="text-[13px] font-bold text-neutral-900 leading-snug">{title}</h4>
                    </div>

                    <p className="text-[12px] text-neutral-600 leading-[1.7] tracking-[-0.005em]">
                        {desc}
                    </p>
                </div>
            </HoverCardContent>
        </HoverCard>
    );
});

Node.displayName = "Node";

export default function ProblemSolution() {
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-100px" });

    const p1Ref = useRef(null);
    const p2Ref = useRef(null);
    const p3Ref = useRef(null);
    const p4Ref = useRef(null);
    const hubRef = useRef(null);
    const s1Ref = useRef(null);
    const s2Ref = useRef(null);
    const s3Ref = useRef(null);
    const s4Ref = useRef(null);

    const p1AnchorRef = useRef(null);
    const p2AnchorRef = useRef(null);
    const p3AnchorRef = useRef(null);
    const p4AnchorRef = useRef(null);
    const s1AnchorRef = useRef(null);
    const s2AnchorRef = useRef(null);
    const s3AnchorRef = useRef(null);
    const s4AnchorRef = useRef(null);
    const hubLeftAnchorRef = useRef(null);
    const hubRightAnchorRef = useRef(null);

    const problems = [
        {
            ref: p1Ref,
            anchorRef: p1AnchorRef,
            icon: <CalendarX className="w-5 h-5 text-red-500" />,
            title: "Manual Interview Scheduling",
            shortDesc: "30% of recruiter time wasted on back-and-forth scheduling emails.",
            desc: "Recruiters spend 30% of their time on back-and-forth emails just to find a mutually available time slot, leading to candidate drop-off and delayed pipelines.",
        },
        {
            ref: p2Ref,
            anchorRef: p2AnchorRef,
            icon: <UserX className="w-5 h-5 text-red-500" />,
            title: "Unconscious Interview Bias",
            shortDesc: "Unstructured interviews are 81% less predictive of performance.",
            desc: "Research shows that unstructured interviews are 81% less predictive of job performance. Human biases around background, appearance, and rapport systematically distort hiring decisions.",
        },
        {
            ref: p3Ref,
            anchorRef: p3AnchorRef,
            icon: <BarChart3 className="w-5 h-5 text-red-500" />,
            title: "Inconsistent Evaluation",
            shortDesc: "Each interviewer uses different criteria, breaking data-driven decisions.",
            desc: "Without standardized rubrics, each interviewer uses different criteria. Candidates are compared on incompatible scales, making data-driven hiring decisions impossible.",
        },
        {
            ref: p4Ref,
            anchorRef: p4AnchorRef,
            icon: <Users className="w-5 h-5 text-red-500" />,
            title: "Recruiter Bandwidth Bottleneck",
            shortDesc: "200+ open roles per recruiter creates a critical hiring bottleneck.",
            desc: "High-growth companies often have 200+ open roles per recruiter. The interview process becomes the critical bottleneck, causing top candidates to accept competing offers.",
        },
    ];

    const solutions = [
        {
            ref: s1Ref,
            anchorRef: s1AnchorRef,
            icon: <Bot className="w-5 h-5 text-neutral-900" />,
            title: "Fully Automated AI Interviews",
            shortDesc: "24/7 conversational AI handles thousands of interviews simultaneously.",
            desc: "Candidates interview on their own schedule—24/7, any timezone. Our conversational AI asks calibrated questions, follows up intelligently, and handles thousands of interviews simultaneously.",
        },
        {
            ref: s2Ref,
            anchorRef: s2AnchorRef,
            icon: <CheckCircle2 className="w-5 h-5 text-neutral-900" />,
            title: "Standardized Assessments",
            shortDesc: "Rubric-based scoring ensures fair, consistent candidate comparison.",
            desc: "Every candidate receives the same structured evaluation. Rubric-based scoring removes guesswork, ensuring fair comparison across your entire talent pipeline.",
        },
        {
            ref: s3Ref,
            anchorRef: s3AnchorRef,
            icon: <TrendingUp className="w-5 h-5 text-neutral-900" />,
            title: "Real-Time Scoring & Analytics",
            shortDesc: "Instant scorecards with skill breakdowns the moment interviews end.",
            desc: "The moment an interview ends, you receive a comprehensive scorecard with skill breakdowns, confidence analysis, and a holistic fit recommendation—no waiting for debriefs.",
        },
        {
            ref: s4Ref,
            anchorRef: s4AnchorRef,
            icon: <Sparkles className="w-5 h-5 text-neutral-900" />,
            title: "Deep Candidate Insights",
            shortDesc: "AI detects communication patterns and cultural alignment signals.",
            desc: "Go beyond surface-level answers. AI analyzes communication patterns, technical depth, problem-solving approach, and cultural alignment signals that humans often miss.",
        },
    ];

    return (
        <section className="relative  py-12 px-6 md:px-12 lg:px-20 bg-white font-dm overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-40 select-none z-0">
                <div className="absolute top-12 left-10 w-[500px] h-[500px] rounded-full bg-neutral-100/70 blur-3xl" />
                <div className="absolute bottom-12 right-10 w-[600px] h-[600px] rounded-full bg-neutral-100/50 blur-3xl" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-6xl text-left mb-20"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight leading-[1.15] mb-6">
                        Traditional Hiring Is Broken.
                        <br />
                        <span className="text-neutral-500">We Engineered the Fix.</span>
                    </h2>
                    <p className="text-base text-neutral-600 leading-relaxed font-medium">
                        Companies lose $240B annually to bad hires. The root cause? A screening process designed for the 1990s, applied to a workforce that expects modern, frictionless experiences.
                    </p>
                </motion.div>

                <div
                    ref={containerRef}
                    className="relative flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 w-full min-h-[500px]"
                >
                    <div className="flex flex-col gap-5 items-center lg:items-start order-1">
                        {problems.map((prob, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -30 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.6, delay: idx * 0.1 + 0.2, ease: [0.16, 1, 0.3, 1] }}
                                className="relative"
                            >
                                <Node
                                    ref={prob.ref}
                                    title={prob.title}
                                    shortDesc={prob.shortDesc}
                                    desc={prob.desc}
                                    align="left"
                                    variant="problem"
                                >
                                    {prob.icon}
                                </Node>
                                <div
                                    ref={prob.anchorRef}
                                    className="absolute top-1/2 right-0 -translate-y-1/2 w-px h-px"
                                />
                            </motion.div>
                        ))}
                    </div>

                    <div className="flex items-center justify-center my-8 lg:my-0 order-2">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="relative"
                        >
                            <Node
                                ref={hubRef}
                                title="AI Interview Engine"
                                align="center"
                            >
                                <Cpu className="w-7 h-7 text-white" />
                            </Node>
                            <div
                                ref={hubLeftAnchorRef}
                                className="absolute top-1/2 left-0 -translate-y-1/2 w-px h-px"
                            />
                            <div
                                ref={hubRightAnchorRef}
                                className="absolute top-1/2 right-0 -translate-y-1/2 w-px h-px"
                            />
                        </motion.div>
                    </div>

                    <div className="flex flex-col gap-5 items-center lg:items-end order-3">
                        {solutions.map((sol, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: 30 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.6, delay: idx * 0.1 + 0.2, ease: [0.16, 1, 0.3, 1] }}
                                className="relative"
                            >
                                <Node
                                    ref={sol.ref}
                                    title={sol.title}
                                    shortDesc={sol.shortDesc}
                                    desc={sol.desc}
                                    align="right"
                                    variant="solution"
                                >
                                    {sol.icon}
                                </Node>
                                <div
                                    ref={sol.anchorRef}
                                    className="absolute top-1/2 left-0 -translate-y-1/2 w-px h-px"
                                />
                            </motion.div>
                        ))}
                    </div>

                    {isInView && (
                        <>
                            {/* Problem beams: hub left border → problem card right border */}
                            <AnimatedBeam
                                containerRef={containerRef}
                                fromRef={hubLeftAnchorRef}
                                toRef={p1AnchorRef}
                                curvature={-75}
                                gradientStartColor="#ef4444"
                                gradientStopColor="#a3a3a3"
                            />
                            <AnimatedBeam
                                containerRef={containerRef}
                                fromRef={hubLeftAnchorRef}
                                toRef={p2AnchorRef}
                                curvature={-30}
                                gradientStartColor="#ef4444"
                                gradientStopColor="#a3a3a3"
                            />
                            <AnimatedBeam
                                containerRef={containerRef}
                                fromRef={hubLeftAnchorRef}
                                toRef={p3AnchorRef}
                                curvature={30}
                                gradientStartColor="#ef4444"
                                gradientStopColor="#a3a3a3"
                            />
                            <AnimatedBeam
                                containerRef={containerRef}
                                fromRef={hubLeftAnchorRef}
                                toRef={p4AnchorRef}
                                curvature={75}
                                gradientStartColor="#ef4444"
                                gradientStopColor="#a3a3a3"
                            />

                            <AnimatedBeam
                                containerRef={containerRef}
                                fromRef={hubRightAnchorRef}
                                toRef={s1AnchorRef}
                                curvature={-75}
                                gradientStartColor="#000000"
                                gradientStopColor="#a3a3a3"
                                reverse
                            />
                            <AnimatedBeam
                                containerRef={containerRef}
                                fromRef={hubRightAnchorRef}
                                toRef={s2AnchorRef}
                                curvature={-30}
                                gradientStartColor="#000000"
                                gradientStopColor="#a3a3a3"
                                reverse
                            />
                            <AnimatedBeam
                                containerRef={containerRef}
                                fromRef={hubRightAnchorRef}
                                toRef={s3AnchorRef}
                                curvature={30}
                                gradientStartColor="#000000"
                                gradientStopColor="#a3a3a3"
                                reverse
                            />
                            <AnimatedBeam
                                containerRef={containerRef}
                                fromRef={hubRightAnchorRef}
                                toRef={s4AnchorRef}
                                curvature={75}
                                gradientStartColor="#000000"
                                gradientStopColor="#a3a3a3"
                                reverse
                            />
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}