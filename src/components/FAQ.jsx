'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { ArrowRight, MessageCircle } from 'lucide-react';

const faqs = [
  {
    question: 'How does the AI evaluate candidates without bias?',
    answer:
      'InterviewTaker conducts structured, standardized interviews where every candidate for a role is assessed against the exact same core competency framework and scoring rubrics. The AI evaluates candidate response content and technical accuracy, completely ignoring demographic factors like age, gender, accent, or background. We continuously audit our algorithms to ensure zero bias and fair, objective grading.',
  },
  {
    question: 'Can we customize the interview questions and evaluation rubrics?',
    answer:
      'Absolutely. You can choose from our library of 50+ role-specific templates or customize them entirely. You define the target skills, technical requirements, and behavioral competencies. The AI dynamically adapts its follow-up questions in real-time based on the candidate\'s responses to thoroughly test those specific traits.',
  },
  {
    question: 'How does the platform prevent cheating and plagiarism?',
    answer:
      'We employ multi-layered integrity verification. This includes tab-activity tracking, copy-paste detection, webcam verification, and browser lock options. Additionally, our AI is trained to detect reading patterns, script-following, or long, unnatural pauses, flagging potential use of external assistance or AI generation tools during the session.',
  },
  {
    question: 'Which Applicant Tracking Systems (ATS) do you integrate with?',
    answer:
      'InterviewTaker integrates out-of-the-box with over 40 popular ATS platforms, including Greenhouse, Lever, Ashby, Workday, and BambooHR. You can automatically send interview invites when a candidate reaches a specific pipeline stage and receive full transcripts, rankings, and hire/no-hire recommendations directly inside their ATS profile.',
  },
  {
    question: 'How long does it take to set up an interview and get results?',
    answer:
      'Setting up a new interview workflow takes less than 5 minutes using our templates. Once a candidate completes their session, our AI-powered Decision Engine processes the conversation, audio, and code to generate a comprehensive, structured evaluation report within 30 seconds.',
  },
  {
    question: 'How is candidate data secured and stored?',
    answer:
      'Data privacy is our top priority. All candidate video, audio, and transcripts are encrypted in transit and at rest using enterprise-grade AES-256 encryption. We are SOC 2 Type II certified and fully compliant with GDPR and CCPA. We also offer customizable data retention policies, allowing you to automatically purge candidate files after evaluation.',
  },
  {
    question: 'What is the candidate experience like?',
    answer:
      'Candidates love the flexibility of InterviewTaker. They can schedule and complete their conversational interview at their convenience, 24/7, without back-and-forth email scheduling. The AI interviewer maintains a warm, professional, and encouraging tone, providing a low-stress environment for candidates to showcase their skills.',
  },
  {
    question: 'Does the platform support live coding and system design tasks?',
    answer:
      'Yes. For technical roles, our platform includes an integrated interactive code editor supporting over 20 programming languages. The AI interviewer observes the candidate\'s coding logic in real-time, asks clarification questions about computational complexity and edge cases, and evaluates both code correctness and architectural trade-offs.',
  },
];

const FAQ = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-60px' });

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="py-24 md:py-32 px-6 md:px-12 bg-white text-neutral-900 overflow-hidden relative border-t border-neutral-200 font-dm"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-20 relative z-10">
        {/* Left side — Header */}
        <motion.div
          ref={headerRef}
          className="flex-1 md:sticky md:top-32 md:self-start"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-neutral-400 uppercase">
              FAQ
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 tracking-tight leading-[1.15] text-neutral-900">
              Questions?
              <br />
              <span className="text-gradient">We&apos;ve got answers.</span>
            </h2>
          </motion.div>
 
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-neutral-500 text-xs md:text-sm mb-8 max-w-md leading-relaxed"
          >
            Everything you need to know about InterviewTaker. Can&apos;t find what
            you&apos;re looking for? Reach out to our support team.
          </motion.p>
 
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Button
              variant="outline"
              className="rounded-full px-5 py-4 border-neutral-200 hover:bg-neutral-50 hover:border-neutral-300 text-neutral-900 transition-all duration-200 group text-xs h-auto font-medium bg-transparent"
            >
              <MessageCircle className="mr-2 size-3.5" />
              Contact support
              <ArrowRight className="ml-1.5 size-3 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
          </motion.div>
 
          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isHeaderInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 grid grid-cols-2 gap-6"
          >
            {[
              { value: '< 4hr', label: 'Avg. response time' },
              { value: '98%', label: 'Satisfaction rate' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-xl font-bold text-neutral-900 tracking-tight">
                  {stat.value}
                </p>
                <p className="text-[10px] text-neutral-400 mt-1 uppercase tracking-wider font-semibold">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
 
        {/* Right side — Accordion */}
        <div className="flex-[1.5]">
          <Accordion
            type="single"
            collapsible
            className="border-none w-full space-y-1"
          >
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.05,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                <AccordionItem
                  value={`item-${i}`}
                  className="border-b border-neutral-200 px-0 transition-colors duration-200 hover:border-neutral-300"
                >
                  <AccordionTrigger className="text-sm md:text-base font-semibold py-5 hover:no-underline hover:text-neutral-700 transition-all duration-200 text-neutral-900 text-left">
                    <span className="flex items-start gap-4">
                      <span className="text-neutral-400 text-xs font-mono mt-0.5 shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{faq.question}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-neutral-500 text-xs md:text-sm leading-relaxed pb-5 pl-8">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
