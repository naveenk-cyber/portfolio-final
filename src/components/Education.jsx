import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";

const Education = () => {
  return (
    <section id="education" className="border-b border-white/5 py-24">
      <div className="section-shell">
        <SectionHeading
          label="Education"
          title="Academic Path"
          description="A focused technology education supporting long-term growth in software development."
        />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="terminal-border grid gap-6 bg-card p-8 md:grid-cols-[auto_1fr_auto]"
        >
          <div className="flex h-16 w-16 items-center justify-center border border-primary/20 bg-base text-primary shadow-neon">
            <GraduationCap size={28} />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
              Degree Track
            </p>
            <h3 className="mt-3 font-display text-2xl uppercase tracking-[0.08em] text-white">
              B.Tech in Information Technology
            </h3>
            <p className="mt-3 text-base text-gray-400">
              EGS Pillay Engineering College, Nagapattinam
            </p>
          </div>
          <div className="self-start border border-secondary/30 px-4 py-2 font-mono text-xs uppercase tracking-[0.24em] text-secondary">
            2024 - 2028
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
