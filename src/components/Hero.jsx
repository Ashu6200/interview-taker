'use client'
import { useState, useEffect } from "react";

export default function HeroSection() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        let active = true;
        requestAnimationFrame(() => {
            if (active) setMounted(true);
        });
        return () => { active = false; };
    }, []);

    return (
        <section className="relative py-24 px-6 md:px-12 lg:px-20 w-full h-screen min-h-[600px] overflow-hidden font-dm">
            <Svg />

            <div className="relative z-10 flex flex-col justify-center h-full max-w-7xl mx-auto">
                <div className={`max-w-[580px] pb-[12vh] transition-all duration-700 ease-in-out ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
                    <span className="inline-flex items-center gap-[6px] py-[6px] px-4 rounded-full border border-white/30 bg-white/15 backdrop-blur-md text-white text-xs font-medium tracking-[0.02em] mb-8">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/90 inline-block" />
                        AI-Powered Hiring Platform
                    </span>

                    <h1 className="font-sora text-[clamp(1.8rem,3vw,2.8rem)] font-extrabold leading-[1.08] text-white mb-6 tracking-[-0.03em]">
                        Hire Better Candidates
                        <br />
                        <span className="text-white/75 font-bold">
                            With AI-Powered Interviews
                        </span>
                    </h1>

                    <p className="text-[1.1rem] leading-[1.7] text-white/78 mb-10 font-normal max-w-[480px]">
                        Conduct structured interviews automatically, evaluate candidates consistently,
                        and save hours of recruiter time.
                    </p>

                    <div className="flex gap-3.5 flex-wrap">
                        <button className="py-3.5 px-8 rounded-full bg-white text-black text-[15px] font-semibold cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.12)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(0,0,0,0.18)] font-dm">
                            Start Interviewing
                        </button>
                        <button className="py-3.5 px-8 rounded-full  border-[1.5px] border-white/40 text-white text-[15px] font-medium cursor-pointer transition-[background-color,border-color] duration-200 hover:bg-white/12 hover:border-white/60 font-dm">
                            Watch Demo →
                        </button>
                    </div>

                    <div className="mt-9 flex gap-6 flex-wrap">
                        <span className="text-[13px] text-white/60 font-medium">🎯 1,000+ Interviews Conducted</span>
                        <span className="text-[13px] text-white/60 font-medium">⭐ 95% Recruiter Satisfaction</span>
                        <span className="text-[13px] text-white/60 font-medium">🏢 Enterprise Ready</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

const Svg = () => {
    return (
        <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1440 1050"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="blobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#000000" />
                    <stop offset="55%" stopColor="#000000" />
                    <stop offset="100%" stopColor="#000000" />
                </linearGradient>

                <linearGradient id="shineGrad" x1="0%" y1="0%" x2="60%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>
            </defs>

            <path
                fill="url(#blobGrad)"
                d="M 11 0 L 1440 1 L 1438 386 q -460 -13 -602 266 Q 627 999 -1 704 L 0 0"
            />

            <path
                fill="url(#shineGrad)"
                opacity="0.5"
                d="
            M0,0
            L1440,0
            L1440,95

            C1400,75  1220,52  1148,72
            C1108,88  1072,148  1058,198
            C1048,235  1085,158  1138,98
            C1185,48  1400,68  1440,95

            L1440,290
            C1440,370  1180,295  980,308
            C820,318  768,385  752,458

            C728,500  648,562  440,580
            C335,560  228,535  118,514
            C62,508  22,504  0,502

            L0,0
            Z
          "
            />

        </svg>
    )


}