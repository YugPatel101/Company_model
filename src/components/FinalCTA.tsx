"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="py-24 relative overflow-hidden bg-dot-grid">
      {/* Decorative Glows */}
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 h-[400px] w-[600px] rounded-full bg-gradient-to-r from-brand-purple/20 via-brand-blue/20 to-brand-cyan/20 blur-[130px] opacity-75 pointer-events-none" />

      <div className="mx-auto max-w-5xl px-6 md:px-8 relative z-10">
        
        {/* CTA Container */}
        <motion.div 
          className="relative rounded-3xl overflow-hidden glass-card p-10 md:p-16 border border-white/10 text-center shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 bg-mesh opacity-10 pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            
            {/* Sparkles Icon */}
            <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-purple/10 border border-brand-purple/20 shadow-md">
              <Sparkles className="h-5 w-5 text-purple-400 animate-pulse" />
            </div>

            {/* Heading */}
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              Ready to Land Your <br />
              <span className="text-gradient-purple-cyan animate-pulse-slow">Dream Job Offer?</span>
            </h3>

            {/* Subtext */}
            <p className="text-sm sm:text-base md:text-lg text-zinc-400 mb-10 leading-relaxed">
              Join thousands of students and engineers preparing for loops at Google, Microsoft, Stripe, and leading AI unicorns. Practice makes perfect.
            </p>

            {/* CTA Button */}
            <Link
              href="#pricing"
              className="relative inline-flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white overflow-hidden group shadow-2xl shadow-brand-purple/30 transition-transform duration-200 hover:scale-[1.02]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan transition-all duration-300 group-hover:opacity-90" />
              <span className="absolute inset-0 bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative flex items-center gap-2">
                <span>Start Practicing for Free</span>
                <ArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
            
          </div>
        </motion.div>

      </div>
    </section>
  );
}
