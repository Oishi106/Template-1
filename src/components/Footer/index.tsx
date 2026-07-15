import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUp, Github, Linkedin, Twitter, Mail, Code2, Facebook } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const socials = [
  { href: "https://github.com", label: "GitHub", Icon: Github },
  { href: "https://linkedin.com", label: "LinkedIn", Icon: Linkedin },
  { href: "https://facebook.com", label: "Facebook", Icon: Facebook },
  { href: "mailto:hello@alex.dev", label: "Email", Icon: Mail },
];

export default function Footer() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="relative mt-16 border-t border-border/60">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <a href="#home" className="flex items-center gap-2 text-lg font-semibold">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-brand shadow-elegant">
                <Code2 className="h-4 w-4 text-primary-foreground" />
              </span>
              Alex<span className="text-gradient">.dev</span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Full-stack developer crafting fast, elegant web experiences.
            </p>
          </div>

          <nav aria-label="Footer">
            <h4 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Navigate
            </h4>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Elsewhere
            </h4>
            <ul className="mt-3 flex items-center gap-2">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-foreground"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Blueprint. All rights reserved.</p>
          <p>Built with React, Tailwind CSS & Motion.</p>
        </div>
      </div>

      <AnimatePresence>
        {show && (
          <motion.a
            href="#home"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full bg-gradient-brand text-primary-foreground shadow-elegant transition-transform hover:scale-110"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.a>
        )}
      </AnimatePresence>
    </footer>
  );
}