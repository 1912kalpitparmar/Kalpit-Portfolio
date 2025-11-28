"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function GradientBackground({ className }: { className?: string }) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
      {/* Blob 1 - Purple (Top Left) */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -50, 100, 0],
          scale: [1, 1.2, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] bg-purple-600/40 rounded-full blur-[120px]"
      />
      
      {/* Blob 2 - Blue (Top Right) */}
      <motion.div
        animate={{
          x: [0, -100, 50, 0],
          y: [0, 100, -50, 0],
          scale: [1, 1.1, 0.8, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-0 -right-1/4 w-[600px] h-[600px] bg-blue-600/40 rounded-full blur-[120px]"
      />

      {/* Blob 3 - Pink (Bottom Left) */}
      <motion.div
        animate={{
          x: [0, 50, -100, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.3, 0.9, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -bottom-1/4 -left-1/4 w-[700px] h-[700px] bg-pink-600/40 rounded-full blur-[120px]"
      />

       {/* Blob 4 - Cyan/Teal (Bottom Right) */}
       <motion.div
        animate={{
          x: [0, -50, 100, 0],
          y: [0, 50, -100, 0],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-cyan-500/40 rounded-full blur-[120px]"
      />

      {/* Blob 5 - Orange (Center-ish) */}
      <motion.div
        animate={{
          x: [0, 150, -150, 0],
          y: [0, -100, 100, 0],
          scale: [1, 1.4, 0.8, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-orange-500/30 rounded-full blur-[120px]"
      />
    </div>
  );
}
