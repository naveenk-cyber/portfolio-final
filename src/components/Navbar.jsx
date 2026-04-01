import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.45 }
    );

    sections.forEach((section) => observer.observe(section));

    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navClasses = scrolled
    ? "border-b border-white/5 bg-darkSecondary/95 backdrop-blur-xl"
    : "bg-transparent";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-in-out ${navClasses}`}>
      <nav className="section-shell flex h-20 items-center justify-between">
        <a
          href="#home"
          className="font-display text-lg font-bold uppercase tracking-[0.28em] text-white"
        >
          NAVEEN<span className="text-primary">.DEV</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative border-b-2 border-transparent pb-2 font-mono text-xs uppercase tracking-[0.28em] text-gray-400 transition-all duration-300 ease-in-out hover:text-white ${
                activeSection === link.href ? "border-primary text-white" : ""
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-[2px] left-0 h-px bg-primary transition-all duration-300 ${
                  activeSection === link.href ? "w-full shadow-[0_0_12px_rgba(0,255,153,0.9)]" : "w-0"
                }`}
              />
            </a>
          ))}
        </div>

        <button
          type="button"
          className="inline-flex border border-primary/25 bg-card p-2 text-primary transition-all duration-300 ease-in-out hover:shadow-neon md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {menuOpen ? (
        <div className="border-t border-white/5 bg-darkSecondary/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <div className="section-shell flex flex-col gap-4 px-0">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-xs uppercase tracking-[0.28em] text-gray-400 transition-all duration-300 ease-in-out hover:text-primary"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
};

export default Navbar;
