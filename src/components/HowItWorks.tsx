"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { 
  Upload, 
  FileCode2, 
  Cpu, 
  Mic2, 
  BarChart3, 
  RotateCw 
} from "lucide-react";

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of the container to animate the vertical line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const steps = [
    {
      step: "01",
      title: "Upload Resume",
      description: "Drop your PDF or DOCX resume. Our AI models analyze your career path, technical skills, and experience history.",
      icon: Upload,
      color: "from-brand-purple to-purple-500",
    },
    {
      step: "02",
      title: "Paste Job Description",
      description: "Provide the job description for the role you're targeting. We align the interview metrics specifically to this role.",
      icon: FileCode2,
      color: "from-brand-blue to-blue-500",
    },
    {
      step: "03",
      title: "AI Generates Questions",
      description: "Our agent synthesizes professional questions covering technical, behavioral, situational, and culture-fit areas.",
      icon: Cpu,
      color: "from-brand-cyan to-cyan-500",
    },
    {
      step: "04",
      title: "Answer Questions",
      description: "Conduct your mock interview. Speak into your microphone or type answers under simulated time pressure.",
      icon: Mic2,
      color: "from-pink-500 to-pink-600",
    },
    {
      step: "05",
      title: "Receive Detailed Feedback",
      description: "Get immediate reports covering accuracy, vocabulary, confidence levels, coding speed, and direct refactoring suggestions.",
      icon: BarChart3,
      color: "from-emerald-400 to-emerald-500",
    },
    {
      step: "06",
      title: "Improve & Repeat",
      description: "Utilize custom tips to shore up weaknesses. Re-run mock sessions to reach peak readiness for your dream loop.",
      icon: RotateCw,
      color: "from-amber-400 to-amber-500",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.h2 
            className="text-xs uppercase tracking-widest text-brand-blue font-bold mb-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Workflow
          </motion.h2>
          <motion.h3 
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            How InterviewAI Prepares You
          </motion.h3>
          <motion.p 
            className="text-lg text-zinc-400 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A six-step automated pipeline designed to bridge the gap between where you are and a signed offer.
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative max-w-5xl mx-auto">
          
          {/* Central Line (Desktop Only) */}
          <div className="absolute left-[30px] md:left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-zinc-800/80 rounded-full" />
          
          {/* Animated Line Progress */}
          <motion.div 
            className="absolute left-[30px] md:left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-brand-purple via-brand-blue to-brand-cyan origin-top rounded-full"
            style={{ scaleY, transformOrigin: "top" }}
          />

          {/* Timeline Nodes */}
          <div className="space-y-16">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 0;

              return (
                <div key={idx} className="relative flex flex-col md:flex-row items-start md:justify-between w-full">
                  {/* Left Side spacer or card */}
                  <div className={`w-full md:w-[45%] flex ${isEven ? "md:justify-end" : "md:justify-start order-1 md:order-2"}`}>
                    {isEven ? (
                      <TimelineCard step={step} Icon={Icon} align="right" />
                    ) : (
                      <div className="hidden md:block" />
                    )}
                  </div>

                  {/* Bullet center dot */}
                  <div className="absolute left-[18px] md:left-1/2 -translate-x-1/2 top-3 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 border border-zinc-700 shadow-md">
                    <div className="h-2 w-2 rounded-full bg-gradient-to-br from-brand-purple to-brand-blue" />
                  </div>

                  {/* Right Side spacer or card */}
                  <div className={`w-full md:w-[45%] pl-14 md:pl-0 flex ${!isEven ? "md:justify-start" : "md:justify-end order-1 md:order-2"}`}>
                    {!isEven ? (
                      <TimelineCard step={step} Icon={Icon} align="left" />
                    ) : (
                      <div className="hidden md:block" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

interface TimelineCardProps {
  step: {
    step: string;
    title: string;
    description: string;
    color: string;
  };
  Icon: React.ComponentType<{ className?: string }>;
  align: "left" | "right";
}

function TimelineCard({ step, Icon, align }: TimelineCardProps) {
  return (
    <motion.div
      className="glass-card rounded-2xl p-6 border border-white/5 w-full hover:border-zinc-700/60 shadow-lg relative group transition-all duration-300"
      initial={{ opacity: 0, x: align === "left" ? 40 : -40, y: 20 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
    >
      <div className="flex items-center justify-between mb-4">
        {/* Step Badge */}
        <span className={`text-[10px] font-bold uppercase tracking-wider rounded-lg px-2.5 py-1 bg-gradient-to-r ${step.color} text-white`}>
          Step {step.step}
        </span>
        <div className="rounded-xl bg-zinc-900/60 p-2 border border-zinc-800 group-hover:border-zinc-700/50 transition-colors">
          <Icon className="h-5 w-5 text-zinc-400 group-hover:text-white transition-colors" />
        </div>
      </div>
      
      <h4 className="text-xl font-bold text-white mb-2 group-hover:text-brand-cyan transition-colors">
        {step.title}
      </h4>
      <p className="text-sm text-zinc-400 leading-relaxed">
        {step.description}
      </p>
    </motion.div>
  );
}
