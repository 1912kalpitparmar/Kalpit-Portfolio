"use client";

import { motion } from "framer-motion";
import { Section } from "./ui/Section";
import { Code, Server, Globe } from "lucide-react";

export function About() {
  return (
    <Section id="about" className="bg-slate-950/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="space-y-12"
      >
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white">About Me</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            I am a passionate Full Stack Developer with a strong foundation in modern web technologies.
            My journey involves building dynamic, scalable, and user-centric applications.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 text-blue-400">
              <Code size={24} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Frontend Development</h3>
            <p className="text-slate-400">
              Crafting responsive and interactive user interfaces using React, Next.js, and Tailwind CSS.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-purple-500/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 text-purple-400">
              <Server size={24} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Backend Development</h3>
            <p className="text-slate-400">
              Building robust APIs and server-side logic with Node.js, Express, and PHP.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-green-500/50 transition-colors">
            <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center mb-4 text-green-400">
              <Globe size={24} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">CMS & Deployment</h3>
            <p className="text-slate-400">
              Expertise in WordPress, WooCommerce, and deploying applications to AWS and other hosting platforms.
            </p>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
