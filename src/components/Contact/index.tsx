import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, MapPin, Phone, Send, Check, Github, Linkedin, Facebook } from "lucide-react";

const info = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@alex.dev",
    href: "mailto:hello@alex.dev",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 010-2288",
    href: "tel:+15550102288",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "San Francisco, CA",
    href: "#",
    color: "from-emerald-500 to-teal-500",
  },
];

const socials = [
  {
    href: "https://facebook.com",
    label: "Facebook",
    Icon: Facebook,
    color: "hover:bg-[#1877F2] hover:border-[#1877F2]",
  },
  {
    href: "https://github.com",
    label: "GitHub",
    Icon: Github,
    color: "hover:bg-cyan-700 hover:border-cyan-700",
  },
  {
    href: "mailto:hello@alex.dev",
    label: "Email",
    Icon: Mail,
    color: "hover:bg-rose-500 hover:border-rose-500",
  },
  {
    href: "https://linkedin.com",
    label: "LinkedIn",
    Icon: Linkedin,
    color: "hover:bg-[#0A66C2] hover:border-[#0A66C2]",
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setSent(false), 3500);
    }, 900);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      {/* decorative color glow */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-fuchsia-500/25 via-purple-500/20 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-500/15 to-transparent blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Let's build something <span className="text-gradient">great</span>.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Got a project, role, or idea in mind? I'd love to hear about it.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl border border-primary/10 p-6 sm:p-8"
          >
            <h3 className="text-lg font-semibold">Get in touch</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Prefer email? Any of these channels work — I usually reply within a day.
            </p>
            <ul className="mt-6 space-y-4">
              {info.map(({ icon: Icon, label, value, href, color }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group flex items-center gap-3 rounded-xl border border-border/70 bg-secondary/40 p-3 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-elegant"
                  >
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br ${color} text-white shadow-sm`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-widest text-muted-foreground">
                        {label}
                      </div>
                      <div className="text-sm font-medium">{value}</div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Follow
              </div>
              <ul className="mt-3 flex items-center gap-3">
                {socials.map(({ href, label, Icon, color }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className={`grid h-11 w-11 place-items-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition-all hover:-translate-y-1 hover:text-white hover:shadow-elegant ${color}`}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass relative rounded-2xl border border-primary/10 p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Name" name="name" placeholder="Your full name" required />
              <Field label="Email" name="email" type="email" placeholder="you@email.com" required />
            </div>
            <div className="mt-4">
              <Field label="Subject" name="subject" placeholder="What's this about?" required />
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-muted-foreground">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me a little about your project..."
                className="w-full resize-none rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-ring"
              />
            </div>
            <button
              type="submit"
              disabled={loading || sent}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-sm font-medium text-primary-foreground shadow-elegant transition-transform hover:scale-[1.03] disabled:opacity-70"
            >
              {loading ? (
                "Sending..."
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
            </button>

            <AnimatePresence>
              {sent && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-5 flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-foreground"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-brand text-primary-foreground">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  Thanks — your message has been sent. I'll get back to you shortly.
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-xs font-medium uppercase tracking-widest text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}