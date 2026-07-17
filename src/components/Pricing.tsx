"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Perfect for testing the platform and starting your preparation.",
      features: [
        "3 mock interviews per month",
        "Basic resume analysis",
        "Standard text-based feedback",
        "Community support access"
      ],
      cta: "Get Started Free",
      href: "#pricing",
      highlighted: false,
      glow: "from-zinc-900 to-zinc-950",
    },
    {
      name: "Pro",
      price: "$29",
      period: "/month",
      description: "Everything you need to confidently crack advanced interviews.",
      features: [
        "Unlimited mock interviews",
        "Detailed speech & pacing analysis",
        "Algorithmic coding loop sandbox",
        "Job description matching fit score",
        "AI-suggested alternate answers",
        "Priority support access"
      ],
      cta: "Upgrade to Pro",
      href: "#pricing",
      highlighted: true,
      glow: "from-brand-purple to-brand-blue",
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Tailored for coding bootcamps, university cohorts, and agencies.",
      features: [
        "Custom company rubric fine-tuning",
        "Team analytics & tracking dashboard",
        "Dedicated account representative",
        "API integration options",
        "SLA and contract guarantees"
      ],
      cta: "Contact Sales",
      href: "#pricing",
      highlighted: false,
      glow: "from-zinc-900 to-zinc-950",
    }
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-dot-grid">
      {/* Decorative background glow */}
      <div className="absolute top-[30%] left-[50%] -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-brand-purple/5 blur-[120px] pointer-events-none" />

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
            Pricing Plans
          </motion.h2>
          <motion.h3 
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Flexible Plans for Every Candidate
          </motion.h3>
          <motion.p 
            className="text-lg text-zinc-400 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Choose a plan that matches your career pace. Practice unlimited mock sessions to unlock your target offer.
          </motion.p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.name}
              className={`glass-card rounded-3xl p-8 border relative flex flex-col justify-between transition-all duration-300 ${
                plan.highlighted 
                  ? "border-brand-purple bg-zinc-950/80 shadow-2xl shadow-brand-purple/10 scale-[1.03] z-20 md:-translate-y-2"
                  : "border-white/5 bg-zinc-900/20 hover:border-zinc-800"
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              whileHover={{ y: plan.highlighted ? -12 : -6 }}
            >
              {/* Highlight Badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-purple to-brand-blue px-4 py-1 text-[11px] font-bold text-white uppercase tracking-wider shadow-lg flex items-center gap-1.5 border border-white/10">
                  <Sparkles className="h-3 w-3" />
                  <span>Most Popular</span>
                </div>
              )}

              <div>
                {/* Plan Name */}
                <h4 className="text-xl font-bold text-white mb-2">{plan.name}</h4>
                <p className="text-sm text-zinc-500 mb-6 leading-relaxed min-h-[40px]">{plan.description}</p>
                
                {/* Price */}
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white">{plan.price}</span>
                  {plan.period && <span className="text-sm text-zinc-500 font-semibold">{plan.period}</span>}
                </div>

                {/* Features List */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className={`rounded-full p-0.5 shrink-0 mt-0.5 ${
                        plan.highlighted ? "bg-brand-purple/20 text-brand-purple" : "bg-zinc-800 text-zinc-400"
                      }`}>
                        <Check className="h-4 w-4" />
                      </div>
                      <span className="text-sm text-zinc-300 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Call to Action Button */}
              <Link
                href={plan.href}
                className={`w-full inline-flex items-center justify-center rounded-xl py-3.5 text-sm font-semibold transition-all ${
                  plan.highlighted
                    ? "relative text-white overflow-hidden group shadow-lg shadow-brand-purple/20"
                    : "border border-zinc-800 hover:border-zinc-700 bg-zinc-900/40 text-zinc-300 hover:text-white"
                }`}
              >
                {plan.highlighted ? (
                  <>
                    <span className="absolute inset-0 bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan transition-all duration-300 group-hover:opacity-90" />
                    <span className="absolute inset-0 bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="relative">{plan.cta}</span>
                  </>
                ) : (
                  <span>{plan.cta}</span>
                )}
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
