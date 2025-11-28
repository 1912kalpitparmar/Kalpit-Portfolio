"use client";

import { motion } from "framer-motion";
import { Section } from "./ui/Section";
import { Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <Section id="contact">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto bg-gradient-to-br from-slate-900 to-slate-900/50 p-8 md:p-12 rounded-3xl border border-slate-800 text-center space-y-8"
      >
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Get In Touch</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 mb-2">
              <Mail size={24} />
            </div>
            <span className="text-slate-300">hello@kalpit.dev</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 mb-2">
              <Phone size={24} />
            </div>
            <span className="text-slate-300">+91 98765 43210</span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 mb-2">
              <MapPin size={24} />
            </div>
            <span className="text-slate-300">India</span>
          </div>
        </div>

        <div className="pt-4">
          <a
            href="mailto:hello@kalpit.dev"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-white text-slate-950 font-medium hover:bg-slate-200 transition-colors"
          >
            Say Hello
          </a>
        </div>
      </motion.div>
    </Section>
  );
}
