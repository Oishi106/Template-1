export type Project = {
  title: string;
  description: string;
  tech: string[];
  image: string;
  demo: string;
  github: string;
};

export const projects: Project[] = [
  {
    title: "Nimbus Analytics",
    description:
      "Real-time SaaS analytics dashboard with customizable widgets, live charts, and multi-tenant workspaces.",
    tech: ["Next.js", "TypeScript", "Tailwind", "Postgres"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    demo: "#",
    github: "#",
  },
  {
    title: "Orbit Commerce",
    description:
      "Modern headless e-commerce storefront with instant search, cart persistence and Stripe checkout.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    demo: "#",
    github: "#",
  },
  {
    title: "Lumen Notes",
    description:
      "Minimal, keyboard-first note app with rich markdown, backlinks, and offline sync.",
    tech: ["Next.js", "Tailwind", "IndexedDB"],
    image:
      "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=1200&q=80",
    demo: "#",
    github: "#",
  },
  {
    title: "Pulse Fitness",
    description:
      "Workout tracker with adaptive programs, streak tracking and beautiful progress visualizations.",
    tech: ["React Native", "Express", "MongoDB"],
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
    demo: "#",
    github: "#",
  },
  {
    title: "Atlas Travel",
    description:
      "AI-powered travel itinerary planner with map-first UI and collaborative trip boards.",
    tech: ["Next.js", "OpenAI", "Mapbox"],
    image:
      "https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=1200&q=80",
    demo: "#",
    github: "#",
  },
  {
    title: "Echo Chat",
    description:
      "Realtime chat platform with threads, presence, reactions and end-to-end typing indicators.",
    tech: ["React", "Socket.io", "Node.js"],
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
    demo: "#",
    github: "#",
  },
];