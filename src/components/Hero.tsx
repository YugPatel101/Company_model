"use client";

import { motion } from "framer-motion";
import { Sparkles, Play, Check, Star, Award, TrendingUp, Cpu } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const progressMetrics = [
    { label: "Technical Skills", value: 95, color: "from-brand-purple to-pink-500" },
    { label: "Confidence", value: 92, color: "from-brand-blue to-brand-cyan" },
    { label: "Communication", value: 89, color: "from-green-400 to-emerald-600" },
    { label: "Grammar", value: 96, color: "from-yellow-400 to-orange-500" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-24 md:py-36 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column - Hero Text */}
          <motion.div
            className="lg:col-span-7 flex flex-col items-start text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* AI Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 rounded-full border border-brand-purple/30 bg-brand-purple/10 px-4 py-1.5 text-xs md:text-sm font-semibold text-purple-300 backdrop-blur-md mb-6 shadow-sm shadow-brand-purple/10"
            >
              <Sparkles className="h-4 w-4 text-purple-400 animate-pulse" />
              <span>AI Powered Interview Preparation</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-white"
            >
              Ace Every Interview <br />
              <span className="text-gradient-purple-cyan animate-pulse-slow">
                with AI Intelligence
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-xl mb-8 leading-relaxed"
            >
              Practice realistic technical and HR interviews powered by AI.
              Receive instant feedback, personalized improvement tips, and increase your confidence before your dream job interview.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10"
            >
              <Link
                href="#pricing"
                className="relative inline-flex items-center justify-center rounded-xl px-8 py-4 text-base font-semibold text-white overflow-hidden group shadow-xl shadow-brand-purple/20 transition-transform duration-200 hover:scale-[1.02]"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan transition-all duration-300 group-hover:opacity-90" />
                <span className="absolute inset-0 bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative">Get Started Free</span>
              </Link>

              <Link
                href="#demo"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/80 px-8 py-4 text-base font-semibold text-zinc-300 hover:text-white transition-all backdrop-blur-md hover:border-zinc-700/60 shadow-lg shadow-black/30 hover:scale-[1.02]"
              >
                <Play className="h-4 w-4 fill-current text-zinc-400 group-hover:text-white" />
                <span>Watch Demo</span>
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-6 border-t border-zinc-900/60 w-full sm:w-auto"
            >
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <span className="text-sm font-medium text-zinc-400">
                Trusted by students preparing for top tech companies.
              </span>
            </motion.div>
          </motion.div>

          {/* Right Column - Dashboard Mockup */}
          <div className="lg:col-span-5 relative flex justify-center items-center w-full min-h-[480px]">
            {/* Dashboard Container (Glassmorphism) */}
            <motion.div
              className="glass-card w-full max-w-[420px] rounded-3xl p-6 md:p-8 relative z-20 border border-white/10"
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {/* Header inside mockup */}
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-5 mb-6">
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-400 border border-emerald-500/20">
                  <Check className="h-3.5 w-3.5" />
                  <span>Resume Uploaded</span>
                </div>
              </div>

              {/* Top stats grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="rounded-2xl bg-zinc-900/50 p-4 border border-zinc-800/40">
                  <span className="text-[11px] font-semibold text-zinc-500 block mb-1">Interview Score</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-white">94</span>
                    <span className="text-xs text-zinc-500">/100</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 mt-2">
                    <Award className="h-3 w-3" />
                    <span>Top 5% candidate</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-zinc-900/50 p-4 border border-zinc-800/40">
                  <span className="text-[11px] font-semibold text-zinc-500 block mb-1">Confidence</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-white">92%</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-brand-blue mt-2">
                    <TrendingUp className="h-3 w-3" />
                    <span>Highly Stable</span>
                  </div>
                </div>
              </div>

              {/* Progress bars inside mockup */}
              <div className="space-y-4">
                <span className="text-[11px] font-semibold text-zinc-500 block uppercase tracking-wider mb-2">Detailed Report</span>
                {progressMetrics.map((metric, index) => (
                  <div key={metric.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-zinc-300">{metric.label}</span>
                      <span className="font-bold text-white">{metric.value}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${metric.color}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${metric.value}%` }}
                        transition={{ duration: 1.5, delay: 0.8 + index * 0.1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Background glowing decorations */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[350px] rounded-full bg-brand-purple/10 blur-[80px] -z-10" />

            {/* Floating Card 1 (AI Feedback) */}
            <motion.div
              className="absolute -top-6 -right-4 md:-right-8 glass-card border border-white/10 rounded-2xl p-4 shadow-xl flex items-center gap-3 z-30 max-w-[200px]"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-purple/20 text-brand-purple">
                <Cpu className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-zinc-500">AI Coach Advice</p>
                <p className="text-xs font-bold text-white">Strong technical focus!</p>
              </div>
            </motion.div>

            {/* Floating Card 2 (Quick Tip) */}
            <motion.div
              className="absolute -bottom-6 -left-6 glass-card border border-white/10 rounded-2xl p-4 shadow-xl flex items-center gap-3 z-30 max-w-[200px]"
              animate={{
                y: [0, 8, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-cyan/20 text-brand-cyan">
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-[10px] font-semibold text-zinc-500">Communication Tips</p>
                <p className="text-xs font-bold text-white">Pace is perfect. Maintain tone.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
