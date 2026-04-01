import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import SectionHeading from "./SectionHeading";

const contacts = [
  {
    label: "Email",
    value: "naveen.k.init@gmail.com",
    href: "mailto:naveen.k.init@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/naveenk-cyber",
    href: "https://github.com/naveenk-cyber",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in.naveenk369",
    href: "https://www.linkedin.com/in/naveenk369",
    icon: Linkedin,
  },
];

const Contact = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section id="contact" className="py-24">
      <div className="section-shell">
        <SectionHeading
          label="Contact"
          title="Let's Connect"
          description="Open to opportunities, collaborations, and meaningful tech conversations."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="terminal-border bg-card p-8"
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
              Reach Out
            </p>
            <div className="mt-8 space-y-4">
              {contacts.map((contact) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={contact.href.startsWith("http") ? "_blank" : undefined}
                    rel={contact.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center gap-4 border border-white/5 bg-dark/70 p-4 transition-all duration-300 ease-in-out hover:-translate-y-[6px] hover:scale-[1.02] hover:border-secondary hover:shadow-yellow"
                  >
                    <div className="flex h-12 w-12 items-center justify-center border border-secondary/30 bg-card text-secondary">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-secondary">
                        {contact.label}
                      </p>
                      <p className="mt-1 text-sm text-gray-400">{contact.value}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="terminal-border bg-card p-8"
            onSubmit={handleSubmit}
          >
            <div className="grid gap-5">
              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-[0.28em] text-textSecondary">
                  Name
                </label>
                <input type="text" name="name" placeholder="Your name" className="input-style" />
              </div>
              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-[0.28em] text-textSecondary">
                  Email
                </label>
                <input type="email" name="email" placeholder="your@email.com" className="input-style" />
              </div>
              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-[0.28em] text-textSecondary">
                  Message
                </label>
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Say hello or share an opportunity..."
                  className="input-style resize-none"
                />
              </div>

              <button type="submit" className="button-primary">
                Send Message
                <Send size={15} />
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
