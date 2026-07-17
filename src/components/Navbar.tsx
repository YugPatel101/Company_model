"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Sparkles, Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 20);
  });

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-zinc-950/70 border-zinc-800/40 backdrop-blur-md py-4"
            : "bg-transparent border-transparent py-6"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple to-brand-blue shadow-lg shadow-brand-purple/20">
                <Sparkles className="h-5 w-5 text-white transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
              <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400">
                InterviewAI
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-zinc-400 transition-colors hover:text-white relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-brand-purple after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop CTA Buttons */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                href="#login"
                className="rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors border border-transparent hover:border-zinc-800/60 hover:bg-zinc-900/40"
              >
                Login
              </Link>
              <Link
                href="#pricing"
                className="relative inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold text-white overflow-hidden group shadow-lg shadow-brand-purple/25"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-brand-purple via-brand-blue to-brand-cyan transition-all duration-300 group-hover:opacity-90" />
                <span className="absolute inset-0 bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative">Get Started</span>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex md:hidden">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center rounded-xl p-2.5 text-zinc-400 hover:bg-zinc-900 hover:text-white border border-transparent hover:border-zinc-800/40 transition-all"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-zinc-950/95 backdrop-blur-lg md:hidden pt-28 px-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={toggleMenu}
                    className="text-lg font-medium text-zinc-300 hover:text-white transition-colors block py-2"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}

              <hr className="border-zinc-800/60 my-2" />

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="flex flex-col gap-4 mt-2"
              >
                <Link
                  href="#login"
                  onClick={toggleMenu}
                  className="rounded-xl border border-zinc-800 bg-zinc-900/20 py-3 text-base font-medium text-zinc-300 hover:text-white hover:bg-zinc-900/50 transition-all"
                >
                  Login
                </Link>
                <Link
                  href="#pricing"
                  onClick={toggleMenu}
                  className="rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue py-3 text-base font-semibold text-white shadow-lg shadow-brand-purple/20 transition-all"
                >
                  Get Started
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
