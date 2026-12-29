import { projects } from "./projects";

export type Tool = {
  name: string;
  /** Slug of a project that used it. The tool gets an underline. */
  usedIn?: string;
  /** Tools that are built with this one, so their projects count too. */
  under?: string[];
};

/** How many projects in data/projects.ts use a tool. */
export const projectCount = ({ name, under = [] }: Tool) =>
  projects.filter(({ tools }) => tools.some((tool) => tool === name || under.includes(tool)))
    .length;

export const stack: { group: string; tools: Tool[] }[] = [
  {
    group: "Languages",
    tools: [
      { name: "Python", usedIn: "hyperpartisan-news-detector" },
      { name: "PHP", usedIn: "vehicle-management-system", under: ["Laravel"] },
      { name: "JavaScript" },
      { name: "Kotlin" },
      { name: "SQL" },
      { name: "HTML" },
      { name: "CSS" },
    ],
  },
  {
    group: "Frameworks",
    tools: [
      { name: "Laravel", usedIn: "nextlog" },
      { name: "FastAPI" },
      { name: "Next.js", usedIn: "auto-reporting-app" },
      { name: "React", usedIn: "auto-reporting-app" },
      { name: "TensorFlow/Keras" },
      { name: "Bootstrap" },
      { name: "Tailwind", usedIn: "certification-management-system" },
    ],
  },
  {
    group: "Databases",
    tools: [
      { name: "MySQL", usedIn: "nextlog" },
      { name: "PostgreSQL" },
      { name: "Oracle", usedIn: "customer-management-system" },
    ],
  },
  {
    group: "Cloud",
    tools: [
      { name: "DigitalOcean" },
      { name: "Vercel" },
      { name: "Nginx" },
      { name: "Ubuntu" },
      { name: "Git" },
    ],
  },
  {
    group: "Tools",
    tools: [
      { name: "VS Code" },
      { name: "Postman" },
      { name: "Figma" },
      { name: "GitHub" },
      { name: "GitLab" },
    ],
  },
  {
    group: "AI agents",
    tools: [{ name: "Claude" }, { name: "ChatGPT" }, { name: "Gemini" }],
  },
];
