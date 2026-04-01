import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const aboutParagraphs = [
  "I am a B.Tech Information Technology student focused on becoming a Java Full Stack Developer. I build real-world projects to transform concepts into practical skills.",
  "With a strong foundation in Java, problem-solving, and web technologies, I continuously improve through consistent learning and development.",
  "Currently focused on backend development, data structures, and full-stack applications.",
];

const About = () => {
  return (
    <section id="about" className="border-b border-white/5 bg-darkSecondary py-24">
      <div className="section-shell">
        <SectionHeading
          label="About"
          title="Built Through Practice"
          description="Focused on real-world learning, backend strength, and steady progress as a developer."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="terminal-border bg-card p-8">
            <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-primary">
              <span className="h-px w-10 bg-primary" />
              Identity Log
            </div>
            <div className="space-y-5 text-base leading-8 text-gray-400">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Core Direction", "Java full-stack development"],
              ["Current Focus", "Backend, DSA, full-stack apps"],
              ["Approach", "Consistent learning through projects"],
              ["Mindset", "Clean systems with practical outcomes"],
            ].map(([title, value]) => (
              <div key={title} className="bg-card p-6 glow-green">
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-primary">
                  {title}
                </p>
                <p className="mt-3 text-sm leading-7 text-gray-400">{value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
