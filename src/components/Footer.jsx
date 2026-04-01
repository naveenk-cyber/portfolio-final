import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-white/5 bg-darkSecondary">
      <div className="section-shell flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-gray-400">
          (c) 2026 Naveen K. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="mailto:naveen.k.init@gmail.com"
            className="border border-white/10 p-3 text-gray-400 transition-all duration-300 ease-in-out hover:border-primary hover:text-primary hover:shadow-neon"
            aria-label="Email"
          >
            <Mail size={16} />
          </a>
          <a
            href="https://github.com/naveenk-cyber"
            target="_blank"
            rel="noreferrer"
            className="border border-white/10 p-3 text-gray-400 transition-all duration-300 ease-in-out hover:border-primary hover:text-primary hover:shadow-neon"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in.naveenk369"
            target="_blank"
            rel="noreferrer"
            className="border border-white/10 p-3 text-gray-400 transition-all duration-300 ease-in-out hover:border-primary hover:text-primary hover:shadow-neon"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
