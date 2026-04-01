import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import SectionHeading from "./SectionHeading";

const projects = [
  {
    title: "Cyber Books Paradise",
    description:
      "A static online bookstore website simulating an e-commerce experience with structured layout and navigation.",
    tech: ["HTML", "CSS"],
    github: "https://github.com/naveenk-cyber/naveenk-cyber-books-paradise",
    features: ["Responsive layout", "Categorized sections", "User-friendly UI"],
  },
  {
    title: "F1 Movie Website",
    description:
      "Two-page static website with trailer, cast details, and booking interface.",
    tech: ["HTML", "CSS"],
    github: "https://github.com/naveenk-cyber/f1-movie-website",
    features: ["Trailer section", "Movie details layout", "Booking UI"],
  },
  {
    title: "Upcoming Events Website",
    description:
      "Simple event listing website with clean and structured layout.",
    tech: ["HTML", "CSS"],
    github: "https://github.com/naveenk-cyber/upcoming-events",
    features: ["Event listing layout", "Clean content structure", "Minimal UI"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="border-b border-white/5 bg-darkSecondary py-24">
      <div className="section-shell">
        <SectionHeading
          label="Projects"
          title="Selected Builds"
          description="Focused practice projects designed to strengthen layout, structure, and user-facing development skills."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="group terminal-border flex h-full flex-col bg-card p-6 transition-all duration-300 ease-in-out hover:-translate-y-[6px] hover:scale-[1.02] hover:border-primary hover:shadow-neon-strong"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
                    Project 0{index + 1}
                  </p>
                  <h3 className="mt-3 font-display text-2xl uppercase tracking-[0.08em] text-white">
                    {project.title}
                  </h3>
                </div>
                <ArrowUpRight className="text-secondary transition-all duration-300 ease-in-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
              </div>

              <p className="text-sm leading-7 text-gray-400">{project.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="border border-secondary/30 bg-dark px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-secondary"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-6 space-y-3 text-sm text-gray-400">
                {project.features.map((feature) => (
                  <p key={feature} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 bg-primary shadow-[0_0_10px_rgba(0,255,153,0.8)]" />
                    {feature}
                  </p>
                ))}
              </div>

              <div className="mt-8 flex-grow" />

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.28em] text-white transition-all duration-300 ease-in-out hover:text-secondary"
              >
                <Github size={16} />
                View GitHub
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
