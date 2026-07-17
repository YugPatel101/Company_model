"use client";

import { useEffect, useState } from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";

export default function BackgroundMesh() {
  const [mounted, setMounted] = useState(false);
  const mouseX = useMotionValue(-9999);
  const mouseY = useMotionValue(-9999);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-50 h-full w-full overflow-hidden bg-zinc-950">
      {/* Base mesh gradient background */}
      <div className="absolute inset-0 bg-mesh opacity-80" />

      {/* Grid of dots */}
      <div className="absolute inset-0 bg-dot-grid opacity-30" />

      {/* Large blurred glowing circle 1 (Purple) */}
      <motion.div
        className="absolute -top-[10%] -left-[10%] h-[500px] w-[500px] rounded-full bg-brand-purple/20 blur-[120px]"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Large blurred glowing circle 2 (Blue) */}
      <motion.div
        className="absolute top-[30%] -right-[10%] h-[600px] w-[600px] rounded-full bg-brand-blue/15 blur-[150px]"
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 40, -40, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Large blurred glowing circle 3 (Cyan) */}
      <motion.div
        className="absolute -bottom-[10%] left-[20%] h-[500px] w-[500px] rounded-full bg-brand-cyan/15 blur-[120px]"
        animate={{
          x: [0, 30, -50, 0],
          y: [0, 50, -30, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Mouse follow glowing light effect */}
      <motion.div
        className="pointer-events-none fixed h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-radial from-brand-purple/10 via-brand-blue/5 to-transparent blur-[80px]"
        style={{
          left: mouseX,
          top: mouseY,
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-white opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.1, 0.5, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>
    </div>
  );
}
