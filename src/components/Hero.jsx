import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

const lines = [
  "Java Full Stack Developer",
  "Aspiring Java Full Stack Developer focused on building real-world projects and scalable systems.",
];

const Hero = () => {
  const [lineIndex, setLineIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    const currentLine = lines[lineIndex];
    let charIndex = 0;
    let timeoutId;

    setDisplayText("");

    const typingInterval = window.setInterval(() => {
      charIndex += 1;
      setDisplayText(currentLine.slice(0, charIndex));

      if (charIndex >= currentLine.length) {
        window.clearInterval(typingInterval);
        timeoutId = window.setTimeout(() => {
          setLineIndex((prev) => (prev + 1) % lines.length);
        }, 1800);
      }
    }, lineIndex === 0 ? 70 : 35);

    return () => {
      window.clearInterval(typingInterval);
      window.clearTimeout(timeoutId);
    };
  }, [lineIndex]);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-primary/10 pt-28"
    >
      <div className="absolute inset-0 opacity-60">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,214,10,0.06),transparent_34%)]" />
      </div>

      <div className="section-shell relative flex min-h-[100svh] items-center py-16">
        <div className="grid w-full gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="mb-4 font-mono text-sm uppercase tracking-[0.35em] text-primary">
              &gt; Neon Terminal / Dev Mode
            </p>
            <h1 className="font-display text-5xl font-bold uppercase tracking-[0.12em] text-white sm:text-6xl lg:text-7xl">
              NAVEEN K
            </h1>
            <div className="mt-8 min-h-[108px] border-l-2 border-primary/60 pl-5 sm:min-h-[92px]">
              <p className="font-mono text-lg text-primary sm:text-2xl">
                {displayText}
                <span className="ml-1 inline-block h-[1.1em] w-[10px] translate-y-1 bg-primary align-middle animate-blink" />
              </p>
            </div>
            <p className="mt-8 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
              Building a sharp, practical path into backend development, data structures,
              and full-stack systems with a strong Java foundation.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#projects" className="button-primary">
                View Projects <ArrowRight size={16} />
              </a>
              <a href="#contact" className="button-secondary">
                Contact Me <Mail size={16} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="terminal-border relative ml-auto w-full max-w-md overflow-hidden bg-card/90 p-6 backdrop-blur"
          >
            <div className="mb-5 flex items-center gap-2">
              <span className="h-3 w-3 bg-primary/90" />
              <span className="h-3 w-3 bg-secondary/80" />
              <span className="h-3 w-3 bg-danger/80" />
            </div>
            <div className="space-y-4 font-mono text-sm">
              <div>
                <span className="text-primary">dev@portfolio:~$</span>{" "}
                <span className="text-white">whoami</span>
              </div>
              <div className="text-gray-400">Naveen K</div>
              <div>
                <span className="text-primary">dev@portfolio:~$</span>{" "}
                <span className="text-white">stack --focus</span>
              </div>
              <div className="space-y-2 text-gray-400">
                <p>Java / HTML / CSS / JavaScript</p>
                <p>MySQL / Git / GitHub / VS Code / IntelliJ IDEA</p>
                <p>Data Structures &amp; Algorithms</p>
              </div>
              <div>
                <span className="text-primary">dev@portfolio:~$</span>{" "}
                <span className="text-white">status</span>
              </div>
              <div className="text-gray-400">
                Currently focused on backend development and scalable full-stack applications.
              </div>
            </div>
            <div className="pointer-events-none absolute -right-8 top-12 h-28 w-28 bg-secondary/10 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
