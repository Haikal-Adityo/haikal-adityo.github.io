export const profile = {
  firstName: "Haikal",
  lastName: "Adityo",
  name: "Haikal Adityo",
  /** Where the site is published. */
  url: "https://haikal-adityo.github.io",
  role: "Full-stack developer",
  lede: "Full-stack developer. I build the screen you see and everything it stands on.",
  location: "Bekasi, Indonesia",
  email: "haikaladityo@gmail.com",
  github: "https://github.com/Haikal-Adityo",
  linkedin: "https://linkedin.com/in/haikaladityo",
  /** Path in public/, such as "/cv.pdf". While empty, the button says "coming soon". */
  cvFile: "/Haikal-Adityo-CV.pdf",
};

export const sections = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Stack", href: "#stack" },
  { label: "About", href: "#about" },
];

export const experience = [
  {
    place: "PT Parama Data Unit",
    role: "Intern Backend Developer",
    dates: "Feb to Jun 2025",
  },
  {
    place: "PT Gamatechno Indonesia",
    role: "Intern Full Stack Developer",
    dates: "Sep 2024 to Mar 2025",
  },
  {
    place: "Universitas Gadjah Mada",
    role: "BASc Computer Software Engineering, GPA 3.88",
    dates: "Aug 2022 to Jul 2026",
  },
];

export const stackNote = "A small number shows how many of the projects above use it.";

export const cutaway = {
  title: "Most of my work is the part nobody screenshots.",
  layers: [
    { name: "Screen", text: "What the drilling team looks at." },
    { name: "Layout", text: "Boxes inside boxes, sized so the numbers never jump." },
    { name: "API", text: "PHP endpoints that keep sending fresh readings." },
    { name: "Data", text: "Every reading kept, so yesterday can be checked too." },
  ],
  note: "PDU Drill Monitoring, 2024. Screen and layers are illustrations.",
};

export const ending = {
  title: "Let’s build the next one.",
  text: "Hiring, planning something, or stuck on a bug? Tell me about it.",
};

export const notFound = {
  title: "This page isn’t here.",
  text: "It was never built, or it has moved. The rest of the site still stands.",
  link: "Back to the homepage",
};
