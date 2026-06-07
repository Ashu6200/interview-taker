'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote:
      "We scaled our technical screening from 50 to 500 candidates a month without hiring additional headcount. The AI reports are incredibly accurate.",
    author: 'Marcus Webb',
    role: 'VP of Engineering, Google',
    stars: 5,
  },
  {
    quote:
      "InterviewTaker saved our team over 40 hours of engineering time in the first week alone. Candidates love the flexible, stress-free scheduling.",
    author: 'Priya Nair',
    role: 'Director of Talent Acquisition, Meta',
    stars: 5,
  },
  {
    quote:
      "The standardized scoring rubrics eliminated subjective hiring bias. Every candidate gets a fair and identical assessment.",
    author: 'Jordan Ito',
    role: 'Head of People, Stripe',
    stars: 5,
  },
  {
    quote:
      "The depth of technical questioning in AI interviews is outstanding. It probes into edge cases and system design trade-offs just like our senior panel would.",
    author: 'Aria Chen',
    role: 'Engineering Manager, OpenAI',
    stars: 5,
  },
  {
    quote:
      "ATS integration works flawlessly. From candidate application to complete evaluation report, our hiring workflow is now fully automated.",
    author: 'Sam Rivera',
    role: 'Principal Recruiter, Netflix',
    stars: 5,
  },
  {
    quote:
      "The platform's cheating detection and integrity safeguards gave us complete confidence in candidate-led assessments.",
    author: 'Lea Hoffmann',
    role: 'Lead Technical Recruiter, Spotify',
    stars: 5,
  },
  {
    quote:
      "We saw a 40% reduction in early attrition and a massive jump in quality-of-hire metrics since switching to InterviewTaker.",
    author: 'Kwame Asante',
    role: 'VP of Talent, Cloudflare',
    stars: 5,
  },
  {
    quote:
      "Candidate feedback has been overwhelmingly positive. They love being able to complete interviews on their own schedule.",
    author: 'Mei Zhang',
    role: 'Technical Recruiting Lead, Microsoft',
    stars: 5,
  },
  {
    quote:
      "Standardized competency frameworks changed the game. Hiring managers now receive structured evidence instead of vague panel feedback.",
    author: 'Alex Mercer',
    role: 'Director of Engineering, AWS',
    stars: 5,
  },
  {
    quote:
      "A complete game-changer. We went from a 2-week screening process to under 24 hours, helping us secure top talent before competitors.",
    author: 'Elena Rostova',
    role: 'Head of Talent, Vercel',
    stars: 5,
  }
];

const TestimonialCard = ({ testimonial }) => {
  return (
    <Card className="w-[320px] md:w-[380px] shrink-0 bg-white border border-neutral-200/70 shadow-[0_2px_12px_-3px_rgba(0,0,0,0.04)] p-6 flex flex-col justify-between hover:bg-neutral-50/20 hover:border-neutral-300/80 transition-all duration-300 group h-[200px] md:h-[220px]">
      <div>
        <div className="flex gap-0.5 mb-3">
          {Array.from({ length: testimonial.stars }).map((_, i) => (
            <Star
              key={i}
              className="size-3 fill-[#f5c542] text-[#f5c542]"
            />
          ))}
        </div>

        <p className="text-neutral-700 text-xs md:text-sm leading-relaxed line-clamp-4">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-3 pt-3 border-t border-neutral-200/60">
        <Avatar className="w-7 h-7 border border-neutral-200">
          <AvatarFallback
            className="text-[9px] font-semibold bg-neutral-100 text-neutral-600"
          >
            {testimonial.author
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </AvatarFallback>
        </Avatar>
        <div>
          <h4 className="text-xs font-semibold text-neutral-900">
            {testimonial.author}
          </h4>
          <p className="text-[9px] text-neutral-500">{testimonial.role}</p>
        </div>
      </div>
    </Card>
  );
};

const Marquee = ({ children, reverse = false, duration = '40s' }) => {
  return (
    <div className="flex overflow-hidden group select-none relative w-full">
      <div 
        className={`flex ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        } group-hover:[animation-play-state:paused]`}
        style={{ '--duration': duration }}
      >
        <div className="flex gap-4 shrink-0 pr-4">
          {children}
        </div>
        <div className="flex gap-4 shrink-0 pr-4" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
};

const Testimonials = () => {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-60px' });

  const firstRow = testimonials.slice(0, 5);
  const secondRow = testimonials.slice(5, 10);

  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 bg-white text-neutral-900 relative overflow-hidden border-t border-neutral-200 font-dm"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-4"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-neutral-400 uppercase">
            Testimonials
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="text-3xl md:text-4xl font-semibold tracking-tight leading-[1.15] text-neutral-900"
          >
            Loved by hiring teams
            <br />
            <span className="text-gradient">worldwide</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-neutral-500 text-xs md:text-sm max-w-sm leading-relaxed"
          >
            Over 12,000 candidates have been evaluated using InterviewTaker at
            top tech companies.
          </motion.p>
        </div>
      </div>

      <div className="relative flex flex-col gap-4 w-full overflow-hidden py-4">
        {/* Gradient fades for seamless scrolling on light background */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />

        <Marquee duration="50s">
          {firstRow.map((t, i) => (
            <TestimonialCard key={`row1-${i}`} testimonial={t} />
          ))}
        </Marquee>

        <Marquee reverse duration="55s">
          {secondRow.map((t, i) => (
            <TestimonialCard key={`row2-${i}`} testimonial={t} />
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Testimonials;
