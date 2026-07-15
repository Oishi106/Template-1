import { motion } from "motion/react";
import { Briefcase, GraduationCap, Heart, Award } from "lucide-react";

const stats = [
  { label: "Projects Shipped", value: "60+" },
  { label: "Years Experience", value: "5+" },
  { label: "Technologies", value: "20+" },
  { label: "Happy Clients", value: "30+" },
];

const timeline = [
  {
    icon: Briefcase,
    title: "Senior Full-Stack Developer",
    org: "Nimbus Labs · Remote",
    period: "2023 — Present",
    desc: "Leading product engineering on a real-time analytics platform used by 20k teams.",
  },
  {
    icon: Briefcase,
    title: "Frontend Engineer",
    org: "Orbit Studio",
    period: "2021 — 2023",
    desc: "Shipped a modular design system and rebuilt the checkout, improving conversion by 27%.",
  },
  {
    icon: GraduationCap,
    title: "B.Sc. Computer Science",
    org: "Tech University",
    period: "2017 — 2021",
    desc: "Graduated with honors. Focus on distributed systems and human-computer interaction.",
  },
];

const interests = ["Design systems", "Open source", "Type theory", "Photography", "Coffee"];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            About
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            A developer who cares about <span className="text-gradient">craft</span>.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            I'm a full-stack engineer with 5+ years of experience turning
            ambiguous ideas into delightful, production-grade products. I
            specialize in React, Next.js and Node.js, and I care deeply about
            performance, accessibility and design detail.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.li
              key={s.label}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0 },
              }}
              className="glass rounded-2xl p-5 text-center"
            >
              <div className="text-3xl font-semibold text-gradient sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs text-muted-foreground sm:text-sm">
                {s.label}
              </div>
            </motion.li>
          ))}
        </motion.ul>

        {/* Timeline + interests */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="mb-6 text-xl font-semibold">Experience & Education</h3>
            <ol className="relative border-l border-border/70 pl-6">
              {timeline.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="mb-8 last:mb-0"
                  >
                    <span className="absolute -left-3 grid h-6 w-6 place-items-center rounded-full bg-gradient-brand text-primary-foreground shadow-elegant">
                      <Icon className="h-3 w-3" />
                    </span>
                    <div className="glass rounded-xl p-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-medium">{item.title}</h4>
                        <span className="text-xs text-muted-foreground">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-sm text-primary/90">{item.org}</p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="glass h-fit rounded-2xl p-6"
          >
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Heart className="h-4 w-4 text-primary" />
              Interests
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Beyond code, these keep me curious and inspired.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {interests.map((i) => (
                <li
                  key={i}
                  className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs text-foreground/80"
                >
                  {i}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-border/60 bg-secondary/40 p-4">
              <Award className="h-5 w-5 text-primary" />
              <p className="text-xs text-muted-foreground">
                AWS Certified · Google UX Certified · Meta React Advanced
              </p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}