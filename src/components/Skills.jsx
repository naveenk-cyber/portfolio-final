import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "HTML5", icon: "devicon-html5-plain colored" },
      { name: "CSS3", icon: "devicon-css3-plain colored" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored" },
    ],
  },
  {
    title: "Backend",
    items: [{ name: "Java", icon: "devicon-java-plain colored" }],
  },
  {
    title: "Database",
    items: [{ name: "MySQL", icon: "devicon-mysql-plain colored" }],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-original" },
      { name: "VS Code", icon: "devicon-vscode-plain colored" },
      { name: "IntelliJ IDEA", icon: "devicon-intellij-plain colored" },
    ],
  },
  {
    title: "Problem Solving",
    items: [{ name: "Data Structures & Algorithms", icon: "DSA", isTextIcon: true }],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: index * 0.08 },
  }),
};

const Skills = () => {
  return (
    <section id="skills" className="border-b border-white/5 py-24">
      <div className="section-shell">
        <SectionHeading
          label="Skills"
          title="Current Toolkit"
          description="A focused stack centered on Java fundamentals, web technologies, tooling, and problem solving."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              custom={groupIndex}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="terminal-border bg-card p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-display text-xl uppercase tracking-[0.16em] text-white">
                  {group.title}
                </h3>
                <span className="h-px w-14 bg-secondary/70" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="group border border-white/5 bg-dark/70 p-4 transition-all duration-300 ease-in-out hover:-translate-y-[6px] hover:scale-[1.02] hover:border-primary hover:shadow-neon"
                  >
                    {skill.isTextIcon ? (
                      <div className="font-mono text-xl font-semibold uppercase tracking-[0.2em] text-primary">
                        {skill.icon}
                      </div>
                    ) : (
                      <i className={`${skill.icon} text-3xl`} aria-hidden="true" />
                    )}
                    <p className="mt-3 text-sm font-medium text-white transition-all duration-300 ease-in-out group-hover:text-primary">
                      {skill.name}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
