"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, Users, Award, ShieldCheck } from "lucide-react";

interface CounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
}

function Counter({ value, suffix = "", prefix = "" }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 2000; // ms
    const increment = Math.ceil(end / (duration / 16)); // ~60fps
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, isInView]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  const stats = [
    {
      value: 100000,
      suffix: "+",
      label: "Interviews Completed",
      icon: Users,
      color: "from-brand-purple to-purple-500",
    },
    {
      value: 96,
      suffix: "%",
      label: "Success Rate",
      icon: Award,
      color: "from-brand-blue to-blue-500",
    },
    {
      value: 40,
      suffix: "+",
      label: "Companies Covered",
      icon: Sparkles,
      color: "from-brand-cyan to-cyan-500",
    },
    {
      value: 1000000,
      suffix: "+",
      label: "Questions Generated",
      icon: ShieldCheck,
      color: "from-pink-500 to-pink-600",
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden bg-zinc-950/40 border-y border-zinc-900/60">
      <div className="mx-auto max-w-7xl px-6 md:px-8 relative z-10">
        
        {/* Grid of stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            
            return (
              <motion.div
                key={idx}
                className="text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                {/* Icon wrapper */}
                <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800/80 group-hover:border-zinc-700/60 transition-colors shadow-inner">
                  <Icon className="h-5 w-5 text-zinc-400 group-hover:text-white transition-colors" />
                </div>
                
                {/* Counter value */}
                <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-2 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                
                {/* Label */}
                <p className="text-xs sm:text-sm font-semibold text-zinc-500 group-hover:text-zinc-400 transition-colors">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
