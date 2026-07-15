import { motion } from "motion/react";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Skills
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Tools I use to <span className="text-gradient">ship</span>.
          </h2>
          <p className="mt-5 text-muted-foreground">
            A focused stack refined over years of building real products.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: gi * 0.1 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-brand" />
                {group.title}
              </h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {group.skills.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.li
                      key={s.name}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.05 }}
                      className="group rounded-xl border border-border/70 bg-secondary/40 p-3 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-elegant"
                    >
                      <div className="flex items-center gap-2">
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/15 text-primary transition-transform group-hover:scale-110">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="text-sm font-medium">{s.name}</span>
                      </div>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${s.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.1 + i * 0.05 }}
                          className="h-full rounded-full bg-gradient-brand"
                        />
                      </div>
                      <div className="mt-1 text-right text-[10px] text-muted-foreground">
                        {s.level}%
                      </div>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}