"use client";

import { motion } from "framer-motion";
import { 
  FileText, 
  Cpu, 
  Zap, 
  Mic, 
  LayoutDashboard, 
  Briefcase 
} from "lucide-react";

export default function Features() {
  const featuresList = [
    {
      icon: FileText,
      title: "Resume Analysis",
      description: "Upload your resume and let AI automatically scan, parse, and understand your professional profile to generate custom-tailored interview paths.",
      color: "from-brand-purple/20 to-purple-500/5",
      iconColor: "text-purple-400",
      glow: "group-hover:shadow-brand-purple/20"
    },
    {
      icon: Cpu,
      title: "AI Mock Interviews",
      description: "Practice unlimited adaptive, real-time mock interviews in high-fidelity simulation environments matching top tier technical and HR loops.",
      color: "from-brand-blue/20 to-blue-500/5",
      iconColor: "text-blue-400",
      glow: "group-hover:shadow-brand-blue/20"
    },
    {
      icon: Zap,
      title: "Real-time Feedback",
      description: "Receive instantaneous suggestions, semantic grammar corrections, and optimized refactored answers right after you finish speaking.",
      color: "from-brand-cyan/20 to-cyan-500/5",
      iconColor: "text-brand-cyan",
      glow: "group-hover:shadow-brand-cyan/20"
    },
    {
      icon: Mic,
      title: "Speech & Audio Analysis",
      description: "Leverage advanced vocal analysis models to track your confidence levels, tone variations, filler word frequencies, and delivery pace.",
      color: "from-pink-500/20 to-pink-500/5",
      iconColor: "text-pink-400",
      glow: "group-hover:shadow-pink-500/20"
    },
    {
      icon: LayoutDashboard,
      title: "Performance Dashboard",
      description: "Log your progress history, view skill matrix progressions, track improvement milestones, and analyze comparative percentiles over time.",
      color: "from-emerald-500/20 to-emerald-500/5",
      iconColor: "text-emerald-400",
      glow: "group-hover:shadow-emerald-500/20"
    },
    {
      icon: Briefcase,
      title: "Job Matching & Fit",
      description: "Paste a target job description and compare it immediately with your resume to see exact skill alignment scores and prep recommendations.",
      color: "from-amber-500/20 to-amber-500/5",
      iconColor: "text-amber-400",
      glow: "group-hover:shadow-amber-500/20"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            className="text-xs uppercase tracking-widest text-brand-purple font-bold mb-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            Capabilities
          </motion.h2>
          <motion.h3 
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Everything You Need to Crack Your Interview
          </motion.h3>
          <motion.p 
            className="text-lg text-zinc-400 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            A powerful suite of intelligent features tailored to turn your resume into a dream offer.
          </motion.p>
        </div>

        {/* Features Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-150px" }}
        >
          {featuresList.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="group relative rounded-3xl glass-card p-8 border border-white/5 transition-all duration-300 hover:border-white/10 hover:bg-zinc-900/30 overflow-hidden"
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
              >
                {/* Accent glow behind card */}
                <div className={`absolute -right-16 -top-16 h-36 w-36 rounded-full bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500`} />

                {/* Icon Container */}
                <div className="relative mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-900/80 border border-zinc-800/80 group-hover:border-zinc-700/60 shadow-lg shadow-black/40">
                  <Icon className={`h-6 w-6 ${feature.iconColor}`} />
                </div>

                {/* Content */}
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-300 transition-all duration-300">
                  {feature.title}
                </h4>
                <p className="text-sm text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors duration-300">
                  {feature.description}
                </p>

                {/* Interactive border element */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brand-purple to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
