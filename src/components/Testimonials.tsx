"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Software Engineer at Google",
      initials: "SJ",
      avatarBg: "from-purple-500 to-indigo-600",
      review: "InterviewAI completely changed how I prep. The mock interview engine was identical to the actual technical rounds at Google. The feedback helped me cut down filler words and structure my system design stories perfectly.",
      stars: 5,
    },
    {
      name: "Marcus Chen",
      role: "Full Stack Dev at Stripe",
      initials: "MC",
      avatarBg: "from-blue-500 to-cyan-600",
      review: "The React and system design mock rounds are insanely detailed. The AI caught minor performance bottlenecks in my live coding sandbox and suggested cleaner refactors. I went into Stripe feeling 100% prepared.",
      stars: 5,
    },
    {
      name: "Elena Rostova",
      role: "Product Manager at Microsoft",
      initials: "ER",
      avatarBg: "from-pink-500 to-rose-600",
      review: "For behavioral loops, this is a total game-changer. The feedback on delivery pace, leadership vocabulary, and tone variation is highly actionable. Landing my senior PM role wouldn't have been this smooth without it.",
      stars: 5,
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-dot-grid">
      {/* Decorative glows */}
      <div className="absolute top-[20%] left-[10%] h-[300px] w-[300px] rounded-full bg-brand-purple/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] h-[300px] w-[300px] rounded-full bg-brand-cyan/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            className="text-xs uppercase tracking-widest text-brand-purple font-bold mb-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Testimonials
          </motion.h2>
          <motion.h3 
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Approved by Successful Candidates
          </motion.h3>
          <motion.p 
            className="text-lg text-zinc-400 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            See how candidates prepared, practiced, and unlocked offers at top global technology startups.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              className="glass-card rounded-3xl p-8 border border-white/5 shadow-xl relative group hover:border-zinc-800 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
            >
              {/* Quote Icon */}
              <Quote className="absolute right-8 top-8 h-8 w-8 text-zinc-800 group-hover:text-brand-purple/20 transition-colors pointer-events-none" />

              {/* Stars */}
              <div className="flex text-amber-500 mb-6 gap-1">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 fill-current" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed italic mb-8 relative z-10">
                &ldquo;{t.review}&rdquo;
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 border-t border-zinc-900/60 pt-6">
                {/* Glowing Gradient initials */}
                <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${t.avatarBg} flex items-center justify-center font-bold text-white shadow-md text-sm shrink-0 shadow-black/40`}>
                  {t.initials}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-brand-cyan transition-colors">
                    {t.name}
                  </h4>
                  <p className="text-xs font-semibold text-zinc-500">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
