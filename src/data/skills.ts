import type { LucideIcon } from "lucide-react";
import {
  Code2,
  FileCode,
  Palette,
  Braces,
  Atom,
  Triangle,
  Server,
  Network,
  Database,
  GitBranch,
  Github,
  MonitorPlay,
  Figma,
  Send,
} from "lucide-react";

export type Skill = {
  name: string;
  level: number; // 0-100
  icon: LucideIcon;
};

export type SkillGroup = {
  title: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", level: 95, icon: FileCode },
      { name: "CSS", level: 92, icon: Palette },
      { name: "Tailwind CSS", level: 94, icon: Code2 },
      { name: "JavaScript", level: 93, icon: Braces },
      { name: "React", level: 95, icon: Atom },
      { name: "Next.js", level: 90, icon: Triangle },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 88, icon: Server },
      { name: "Express.js", level: 85, icon: Network },
    ],
  },
  {
    title: "Database",
    skills: [{ name: "MongoDB", level: 82, icon: Database }],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", level: 90, icon: GitBranch },
      { name: "GitHub", level: 92, icon: Github },
      { name: "VS Code", level: 95, icon: MonitorPlay },
      { name: "Figma", level: 80, icon: Figma },
      { name: "Postman", level: 85, icon: Send },
    ],
  },
];