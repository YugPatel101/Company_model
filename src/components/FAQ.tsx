"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      question: "How does InterviewAI work?",
      answer: "InterviewAI utilizes advanced generative AI models combined with specialized vocal analysis algorithms. Once you upload your resume and target job details, the AI generates context-specific questions. You answer via typing or speaking, and the engine analyzes your response semantics, grammar, confidence, and pacing in real-time to generate coaching cards."
    },
    {
      question: "Is there a free plan available?",
      answer: "Yes, we offer a completely free plan that includes 3 mock interview sessions per month, standard resume reviews, and basic textual analysis reports. You don't need a credit card to sign up and start practicing."
    },
    {
      question: "Can I upload my resume in any format?",
      answer: "Yes, we support standard formats including PDF, DOCX, and TXT files. The resume scanner extracts details regarding your technical projects, experience timeline, and past roles to customize the AI interviewer's persona."
    },
    {
      question: "Does InterviewAI support coding and technical interviews?",
      answer: "Absolutely. Our platform contains a built-in sandbox editor that supports algorithm code-along reviews, SQL queries, and structural data design loops. The AI evaluates code correctness, time complexity (Big O), and overall code style optimization."
    },
    {
      question: "Are my mock interview responses kept private?",
      answer: "Yes, privacy is a core priority. All uploaded resumes, spoken transcripts, audio files, and feedback loops are encrypted in transit and at rest. We never share your data with recruiters or sell it to third parties."
    }
  ];

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 relative overflow-hidden bg-zinc-950/20">
      <div className="mx-auto max-w-4xl px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            className="text-xs uppercase tracking-widest text-brand-cyan font-bold mb-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Support
          </motion.h2>
          <motion.h3 
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Frequently Asked Questions
          </motion.h3>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <motion.div
                key={idx}
                className="rounded-2xl glass-card border border-white/5 overflow-hidden transition-all duration-300 hover:border-white/10"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none select-none"
                >
                  <span className="text-base sm:text-lg font-bold text-white group-hover:text-zinc-200 transition-colors">
                    {faq.question}
                  </span>
                  <div className={`rounded-lg bg-zinc-900 border border-zinc-800 p-1.5 transition-transform duration-300 ${
                    isOpen ? "rotate-180 border-brand-purple/40 bg-brand-purple/10" : ""
                  }`}>
                    <ChevronDown className={`h-4.5 w-4.5 text-zinc-400 transition-colors ${
                      isOpen ? "text-purple-300" : ""
                    }`} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-zinc-400 leading-relaxed border-t border-zinc-900/40 mt-1">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
