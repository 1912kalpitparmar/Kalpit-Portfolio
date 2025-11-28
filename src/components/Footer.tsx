import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-slate-400 text-sm">
          © {new Date().getFullYear()} Kalpit Parmar. All rights reserved.
        </div>
        
        <div className="flex space-x-6">
          <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
            <Github size={20} />
          </a>
          <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">
            <Twitter size={20} />
          </a>
          <a href="mailto:contact@example.com" className="text-slate-400 hover:text-blue-400 transition-colors">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
