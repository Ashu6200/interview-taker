// 'use client'
// import { useRef } from "react";
// import { motion, useScroll, useTransform, useInView } from "framer-motion";

// export default function WhyChooseUs() {
//     const sectionRef = useRef(null);
//     const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

//     const { scrollYProgress } = useScroll({
//         target: sectionRef,
//         offset: ["start end", "end start"],
//     });

//     const parallaxY = useTransform(scrollYProgress, [0, 1], [50, -50]);

//     const reasons = [
//         {
//             stat: "80%",
//             title: "Reduce Screening Time by 80%",
//             desc: "What used to take a 5-person recruiting team an entire week now happens overnight. AI screens hundreds of candidates in parallel while your team focuses on strategic hiring decisions and candidate experience.",
//             barWidth: "80%",
//             comparative: "5 days → 2 hours",
//             icon: (
//                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//                     <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
//                 </svg>
//             ),
//         },
//         {
//             stat: "100%",
//             title: "Fair & Consistent Evaluation",
//             desc: "Every candidate—regardless of background, timezone, or interviewer mood—receives an identical structured assessment. Scoring rubrics ensure apples-to-apples comparison, eliminating the inconsistency that plagues panel interviews.",
//             barWidth: "100%",
//             comparative: "0% subjective bias",
//             icon: (
//                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//                     <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
//                 </svg>
//             ),
//         },
//         {
//             stat: "500×",
//             title: "Scale Without Adding Headcount",
//             desc: "Need to hire 200 engineers across three continents? Our AI interviews candidates simultaneously, 24 hours a day. Scale your pipeline from 50 to 5,000 candidates without hiring a single additional recruiter.",
//             barWidth: "95%",
//             comparative: "24/7 concurrency",
//             icon: (
//                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//                     <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
//                 </svg>
//             ),
//         },
//         {
//             stat: "3×",
//             title: "3× Better Hiring Decisions",
//             desc: "Replace gut feelings with structured evidence. Teams using our platform report 3× improvement in quality-of-hire metrics, 40% reduction in early attrition, and significantly higher hiring manager satisfaction scores.",
//             barWidth: "75%",
//             comparative: "-40% attrition rate",
//             icon: (
//                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
//                     <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
//                     <polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" />
//                 </svg>
//             ),
//         },
//     ];

//     return (
//         <section
//             ref={sectionRef}
//             className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-white text-neutral-900 border-t border-neutral-200 font-dm overflow-hidden"
//         >
//             {/* Parallax background element */}
//             <motion.div
//                 style={{ y: parallaxY }}
//                 className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-linear-to-bl from-(--primary)/2 to-transparent pointer-events-none"
//             />

//             <div className="relative z-10 max-w-7xl mx-auto">
//                 <motion.div
//                     initial={{ opacity: 0, y: 30 }}
//                     animate={isInView ? { opacity: 1, y: 0 } : {}}
//                     transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//                     className=" mb-16"
//                 >
//                     <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-neutral-400 uppercase">
//                         Why AI Interviewer
//                     </p>
//                     <h2 className="max-w-5xl text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-neutral-900 leading-[1.15]">
//                         The Competitive Advantage{" "}
//                         <br />
//                         <span className="text-gradient">Your Hiring Team Needs</span>
//                     </h2>
//                     <p className="my-4 max-w-2xl text-sm lg:text-base font-normal text-neutral-500 leading-relaxed">
//                         In a talent market where the best candidates are off the market in 10 days, speed and precision aren&apos;t optional—they&apos;re existential.
//                     </p>
//                 </motion.div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-2 md:px-8">
//                     {reasons.map((r, i) => (
//                         <motion.div
//                             key={i}
//                             initial={{ opacity: 0, y: 28 }}
//                             animate={isInView ? { opacity: 1, y: 0 } : {}}
//                             transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
//                             whileHover={{ y: -4 }}
//                             className="group"
//                         >
//                             <div className="rounded-2xl p-7 md:p-8 bg-white border border-neutral-200/70 transition-all duration-500 h-full gradient-border relative overflow-hidden flex flex-col justify-between">
//                                 <div>
//                                     <div className="flex items-center justify-between mb-6">
//                                         <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-200/60 flex items-center justify-center text-neutral-800 shrink-0 group-hover:scale-105 group-hover:bg-neutral-100/80 transition-all duration-300">
//                                             {r.icon}
//                                         </div>
//                                         <span className="text-[10px] font-semibold tracking-wider text-neutral-400 bg-neutral-50 px-2.5 py-1 rounded-full border border-neutral-100">
//                                             {r.comparative}
//                                         </span>
//                                     </div>

//                                     <div className="mb-4">
//                                         <span className="font-sora text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 leading-none">
//                                             {r.stat}
//                                         </span>
//                                     </div>

//                                     <h3 className="font-sora text-base font-bold text-neutral-900 mb-2.5">
//                                         {r.title}
//                                     </h3>
//                                     <p className="text-[13px] text-neutral-500 leading-relaxed mb-6 font-normal">
//                                         {r.desc}
//                                     </p>
//                                 </div>

//                                 {/* Progress bar */}
//                                 <div className="h-1 rounded-full bg-neutral-100 overflow-hidden">
//                                     <motion.div
//                                         initial={{ width: 0 }}
//                                         animate={isInView ? { width: r.barWidth } : {}}
//                                         transition={{ duration: 1.2, delay: 0.4 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
//                                         className="h-full rounded-full bg-neutral-900"
//                                     />
//                                 </div>
//                             </div>
//                         </motion.div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }


'use client';

import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
  useSpring,
} from 'framer-motion';

const REASONS = [
  {
    stat: '80%',
    title: 'Reduce Screening Time by 80%',
    description:
      'What used to take a 5-person recruiting team an entire week now happens overnight. AI screens hundreds of candidates in parallel while your team focuses on strategic hiring decisions and candidate experience.',
    label: '5 days → 2 hours',
  },
  {
    stat: '100%',
    title: 'Fair & Consistent Evaluation',
    description:
      'Every candidate receives an identical structured assessment. Scoring rubrics ensure apples-to-apples comparison and eliminate interviewer inconsistency.',
    label: '0% subjective bias',
  },
  {
    stat: '500×',
    title: 'Scale Without Adding Headcount',
    description:
      'Interview thousands of candidates simultaneously across time zones without hiring additional recruiters.',
    label: '24/7 concurrency',
  },
  {
    stat: '3×',
    title: 'Better Hiring Decisions',
    description:
      'Replace intuition with structured evidence. Teams report significantly better quality-of-hire metrics and reduced attrition.',
    label: '-40% attrition',
  },
];

const ITEM_HEIGHT = 100;

export default function WhyChooseUs() {
  const sectionRef = useRef(null);

  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 30,
    stiffness: 120,
  });

  useMotionValueEvent(smoothProgress, 'change', latest => {
    const idx = Math.min(
      REASONS.length - 1,
      Math.max(0, Math.floor(latest * REASONS.length))
    );

    setActive(idx);
  });

  return (
    <section
      ref={sectionRef}
      className="relative bg-white py-12 px-6 md:px-12 lg:px-20 font-dm"
      style={{
        minHeight: `${REASONS.length * ITEM_HEIGHT}vh`,
      }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}

        <div className="mb-24">

          <span className="text-xs uppercase tracking-[0.25em] text-neutral-400 font-semibold">
            Why AI Interviewer
          </span>

          <h2 className="mt-4 text-4xl md:text-6xl font-medium tracking-tight leading-[1.05]">
            The Competitive Advantage
            <br />
            <span className="text-neutral-400">
              Your Hiring Team Needs
            </span>
          </h2>

        </div>

        {/* Sticky Layout */}

        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-16">

          {/* LEFT */}

          <div className="hidden lg:block">

            <div className="sticky top-28 h-[70vh] flex items-center">

              <AnimatePresence mode="wait">

                <motion.div
                  key={active}
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -40,
                  }}
                  transition={{
                    duration: 0.45,
                  }}
                >
                  <div className="leading-none">

                    <div className="font-sora font-black tracking-[-0.08em] text-[140px] xl:text-[180px] text-neutral-900">
                      {REASONS[active].stat}
                    </div>

                    <div className="mt-6 h-px w-32 bg-neutral-200" />

                    <div className="mt-6 text-sm uppercase tracking-[0.2em] text-neutral-400">
                      Proven Impact
                    </div>

                  </div>
                </motion.div>

              </AnimatePresence>

            </div>

          </div>

          {/* RIGHT */}

          <div>

            {REASONS.map((reason, i) => (
              <div
                key={i}
                className="h-screen flex items-center"
              >
                <motion.div
                  animate={{
                    opacity: active === i ? 1 : 0.3,
                    y: active === i ? 0 : 40,
                  }}
                  transition={{
                    duration: 0.4,
                  }}
                  className="max-w-xl"
                >

                  {/* Mobile Stat */}

                  <div className="lg:hidden mb-8">

                    <span className="text-7xl font-black tracking-tight">
                      {reason.stat}
                    </span>

                  </div>

                  <div className="mb-5 inline-flex items-center rounded-full border border-neutral-200 px-4 py-2 text-xs font-medium text-neutral-500">
                    {reason.label}
                  </div>

                  <h3 className="text-3xl md:text-5xl font-medium tracking-tight leading-[1.1] text-neutral-900 mb-6">
                    {reason.title}
                  </h3>

                  <p className="text-lg leading-8 text-neutral-500">
                    {reason.description}
                  </p>

                </motion.div>
              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}