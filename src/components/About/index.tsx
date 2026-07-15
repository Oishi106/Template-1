import { motion } from "motion/react";
import { Briefcase, GraduationCap, Heart, Award } from "lucide-react";

const stats = [
  { label: "Projects Shipped", value: "60+", color: "from-fuchsia-500 to-purple-500" },
  { label: "Years Experience", value: "5+", color: "from-cyan-500 to-blue-500" },
  { label: "Technologies", value: "20+", color: "from-amber-500 to-orange-500" },
  { label: "Happy Clients", value: "30+", color: "from-emerald-500 to-teal-500" },
];

const timeline = [
  {
    icon: Briefcase,
    title: "Senior Full-Stack Developer",
    org: "Nimbus Labs · Remote",
    period: "2023 — Present",
    desc: "Leading product engineering on a real-time analytics platform used by 20k teams.",
    color: "from-fuchsia-500 to-purple-500",
  },
  {
    icon: Briefcase,
    title: "Frontend Engineer",
    org: "Orbit Studio",
    period: "2021 — 2023",
    desc: "Shipped a modular design system and rebuilt the checkout, improving conversion by 27%.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: GraduationCap,
    title: "B.Sc. Computer Science",
    org: "Tech University",
    period: "2017 — 2021",
    desc: "Graduated with honors. Focus on distributed systems and human-computer interaction.",
    color: "from-emerald-500 to-teal-500",
  },
];

const interestColors = [
  "border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-300",
  "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  "border-amber-500/30 bg-amber-500/10 text-amber-300",
  "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  "border-rose-500/30 bg-rose-500/10 text-rose-300",
];

const interests = ["Design systems", "Open source", "Type theory", "Photography", "Coffee"];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      {/* decorative color glow */}
      <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-purple-500/25 via-fuchsia-500/15 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-500/15 to-transparent blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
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
              className="glass relative overflow-hidden rounded-2xl border border-primary/10 p-5 text-center transition-transform hover:-translate-y-1"
            >
              <div
                className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${s.color} opacity-[0.08]`}
              />
              <div
                className={`bg-gradient-to-br ${s.color} bg-clip-text text-3xl font-semibold text-transparent sm:text-4xl`}
              >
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
                    <span
                      className={`absolute -left-3 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br ${item.color} text-white shadow-elegant`}
                    >
                      <Icon className="h-3 w-3" />
                    </span>
                    <div className="glass rounded-xl border border-primary/10 p-4 transition-colors hover:border-primary/30">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-medium">{item.title}</h4>
                        <span className="text-xs text-muted-foreground">
                          {item.period}
                        </span>
                      </div>
                      <p
                        className={`bg-gradient-to-r ${item.color} bg-clip-text text-sm font-medium text-transparent`}
                      >
                        {item.org}
                      </p>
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
            className="glass h-fit rounded-2xl border border-primary/10 p-6"
          >
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Heart className="h-4 w-4 text-rose-400" />
              Interests
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Beyond code, these keep me curious and inspired.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {interests.map((interest, i) => (
                <li
                  key={interest}
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${
                    interestColors[i % interestColors.length]
                  }`}
                >
                  {interest}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-3 rounded-xl border border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-orange-500/5 p-4">
              <Award className="h-5 w-5 text-amber-400" />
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