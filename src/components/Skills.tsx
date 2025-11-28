"use client";

import { motion } from "framer-motion";
import { Section } from "./ui/Section";

const skills = [
  "Next.js", "React.js", "MERN Stack", "Tailwind CSS",
  "HTML5", "CSS3", "JavaScript", "TypeScript",
  "Node.js", "Express", "MongoDB", "Core PHP",
  "WordPress", "WooCommerce", "Elementor", "HTML to WP",
  "API Integration", "API Creation", "AWS S3", "Web Hosting"
];

export function Skills() {
  return (
    <Section id="skills">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="space-y-12"
      >
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white">My Skills</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A comprehensive list of technologies and tools I work with.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="px-6 py-3 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/50 hover:bg-blue-500/10 transition-all cursor-default"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
