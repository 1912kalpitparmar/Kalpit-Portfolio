"use client";

import { motion } from "framer-motion";
import { Section } from "./ui/Section";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured online store built with Next.js, Stripe, and Sanity CMS.",
    tags: ["Next.js", "Stripe", "Sanity", "Tailwind"],
    image: "/project1.jpg", // Placeholder
    demo: "#",
    github: "#"
  },
  {
    title: "Portfolio Website",
    description: "A modern portfolio website with dark mode and smooth animations.",
    tags: ["React", "Framer Motion", "Tailwind"],
    image: "/project2.jpg", // Placeholder
    demo: "#",
    github: "#"
  },
  {
    title: "Task Management App",
    description: "A productivity app for managing tasks and projects with real-time updates.",
    tags: ["MERN Stack", "Socket.io", "Redux"],
    image: "/project3.jpg", // Placeholder
    demo: "#",
    github: "#"
  }
];

export function Projects() {
  return (
    <Section id="projects" className="bg-slate-950/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="space-y-12"
      >
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Projects</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Here are some of the projects I've worked on.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden hover:border-blue-500/50 transition-all"
            >
              <div className="aspect-video bg-slate-800 relative overflow-hidden">
                {/* Placeholder for image */}
                <div className="absolute inset-0 flex items-center justify-center text-slate-600 bg-slate-800 group-hover:bg-slate-700 transition-colors">
                  Project Preview
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-2">
                  <a href={project.github} className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-sm">
                    <Github size={16} /> Code
                  </a>
                  <a href={project.demo} className="text-slate-400 hover:text-white transition-colors flex items-center gap-1 text-sm">
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
