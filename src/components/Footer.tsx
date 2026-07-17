"use client";

import { motion } from "framer-motion";
import { Sparkles, Github, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  const socials = [
    { name: "Twitter", icon: Twitter, href: "https://twitter.com" },
    { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
    { name: "GitHub", icon: Github, href: "https://github.com" },
  ];

  return (
    <footer id="contact" className="border-t border-zinc-900/80 bg-zinc-950/80 pt-16 pb-12 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-zinc-900/60">
          
          {/* Logo & Description */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-purple to-brand-blue shadow-lg shadow-brand-purple/20">
                <Sparkles className="h-4.5 w-4.5 text-white transition-transform duration-300 group-hover:scale-110" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                InterviewAI
              </span>
            </Link>
            <p className="text-sm text-zinc-500 max-w-sm leading-relaxed">
              Ace every interview with our adaptive AI simulator. Practice technical coding, system design, and behavioral loops under realistic conditions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 flex flex-col md:items-center gap-4">
            <div>
              <h4 className="text-sm font-bold text-zinc-300 mb-4 tracking-wider uppercase">Platform</h4>
              <div className="flex flex-col gap-3">
                {links.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-sm font-medium text-zinc-500 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Legal / Contact */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="text-sm font-bold text-zinc-300 mb-4 tracking-wider uppercase">Support & Legal</h4>
            <div className="flex flex-col gap-3">
              <Link href="#contact" className="text-sm font-medium text-zinc-500 hover:text-white transition-colors">
                support@interviewai.co
              </Link>
              <Link href="#privacy" className="text-sm font-medium text-zinc-500 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#terms" className="text-sm font-medium text-zinc-500 hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-xs text-zinc-600">
            &copy; {currentYear} InterviewAI Inc. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-9 w-9 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700/60 text-zinc-500 hover:text-white flex items-center justify-center transition-all shadow-inner"
                  title={social.name}
                >
                  <Icon className="h-4.5 w-4.5" />
                </Link>
              );
            })}
          </div>
        </div>

      </div>
    </footer>
  );
}
