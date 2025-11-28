"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Section } from "./ui/Section";
import { GradientBackground } from "./ui/GradientBackground";

export function Hero() {
  return (
    <div className="relative overflow-hidden">
      <GradientBackground />
      <Section id="home" className="min-h-screen flex items-center justify-center pt-16 relative z-10">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="px-3 py-1 rounded-full bg-slate-800/50 backdrop-blur-sm text-blue-400 text-sm font-medium border border-slate-700/50">
              Welcome to my portfolio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-white"
          >
            Hi, I'm <span className="text-gradient">Kalpit Parmar</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-slate-300 max-w-2xl mx-auto"
          >
            Full Stack Developer specializing in Next.js, React, MERN Stack, and WordPress. 
            Building scalable and beautiful web applications.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <a
              href="#projects"
              className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors flex items-center gap-2 group shadow-lg shadow-blue-500/25"
            >
              View My Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/resume.pdf"
              className="px-8 py-3 rounded-full bg-slate-800/50 hover:bg-slate-700/50 text-white font-medium transition-colors border border-slate-700/50 backdrop-blur-sm flex items-center gap-2"
            >
              Download Resume
              <Download size={18} />
            </a>
          </motion.div>
        </div>
      </Section>
    </div>
  );
}
