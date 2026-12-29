export type Project = {
  slug: string;
  title: string;
  /** For the big panels. */
  shortTitle?: string;
  year: string;
  kind: "Internal system" | "Company website" | "Final project";
  /** "live" shows the green dot. */
  status: "live" | "development" | "none";
  /** Only when the public may visit. Shows the arrow and "Visit site". */
  liveUrl?: string;
  /** Company or context, and dates. */
  meta: string;
  tools: string[];
  summary: string;
  did: string[];
  /** File name in public/projects, 1600 x 1000. The small copy is made automatically. */
  picture: string;
  /** The hero wall only shows "redrawn" pictures. */
  pictureType: "redrawn" | "homepage";
  /** Panel background. */
  colour: string;
  /** White text on the panel. */
  onDark?: boolean;
  /** Gets a full-screen panel, in this order. */
  featured?: 1 | 2 | 3;
};

/** Newest first. The order here is the order on the page. */
export const projects: Project[] = [
  {
    slug: "certification-management-system",
    title: "Certification Management System",
    year: "2026",
    kind: "Internal system",
    status: "development",
    meta: "December 2026 to now",
    tools: ["Laravel", "MySQL", "Tailwind"],
    summary:
      "A certification system that ran on old PHP for over ten years, rebuilt on Laravel with the same workflow.",
    did: [
      "45 pages rebuilt, from exam scheduling to results",
      "Certificate PDFs with QR codes, matched pixel by pixel to the old ones",
      "Participant import from Excel that saves everything or nothing",
    ],
    picture: "cert.webp",
    pictureType: "redrawn",
    colour: "#b9dfae",
  },
  {
    slug: "energi-prima-nusantara",
    title: "PT Energi Prima Nusantara",
    shortTitle: "Energi Prima",
    year: "2026",
    kind: "Company website",
    status: "live",
    liveUrl: "https://epn.co.id",
    meta: "November 2026 to now",
    tools: ["Laravel", "Filament", "Livewire"],
    summary: "A company website in two languages, with a map of 46 work locations.",
    did: [
      "An interactive map with filters",
      "Indonesian and English pages",
      "An admin panel for the company’s own team",
    ],
    picture: "epn.webp",
    pictureType: "homepage",
    colour: "#12233f",
    onDark: true,
    featured: 3,
  },
  {
    slug: "teknik-energi-utama",
    title: "PT Teknik Energi Utama",
    year: "2026",
    kind: "Company website",
    status: "live",
    liveUrl: "https://teu.co.id",
    meta: "November 2026",
    tools: ["Laravel", "Filament", "Livewire"],
    summary: "A 17-page company website, with an admin panel for the parts that change.",
    did: [
      "An inbox for messages from the contact form",
      "A photo gallery that prepares its own web-sized pictures",
      "Redirects from the old addresses",
    ],
    picture: "teu.webp",
    pictureType: "homepage",
    colour: "#16384a",
    onDark: true,
  },
  {
    slug: "eleska-hakit",
    title: "PT Eleska Hakit",
    year: "2026",
    kind: "Company website",
    status: "live",
    liveUrl: "https://eleskahakit.com",
    meta: "October to November 2026",
    tools: ["Laravel", "Filament", "GSAP"],
    summary: "The public website of a certification body for power plant workers.",
    did: [
      "Searchable directories of assessors and test sites",
      "An admin panel for eight types of content",
      "An English homepage",
    ],
    picture: "eleska.webp",
    pictureType: "homepage",
    colour: "#f6c9ac",
  },
  {
    slug: "customer-management-system",
    title: "Customer Management System",
    year: "2026",
    kind: "Internal system",
    status: "development",
    meta: "October 2026 to now",
    tools: ["Laravel", "Oracle", "Docker"],
    summary:
      "Customer records, surveys and improvement plans, moved from plain PHP to Laravel without changing the database.",
    did: [
      "34 modules moved to Laravel",
      "Plans that pass through two approvals, then quarterly progress",
      "An offline install package for a server without internet",
    ],
    picture: "customers.webp",
    pictureType: "redrawn",
    colour: "#0085bd",
    onDark: true,
  },
  {
    slug: "vehicle-management-system",
    title: "Vehicle Management System",
    year: "2026",
    kind: "Internal system",
    status: "live",
    meta: "September to November 2026",
    tools: ["Laravel", "MySQL", "Alpine.js"],
    summary: "Inspections, mileage, fuel and loans for the vehicles of a port management unit.",
    did: [
      "Joined in the second phase, continuing another developer’s work",
      "13 new features and 19 fixes delivered in five weeks",
    ],
    picture: "vms.webp",
    pictureType: "redrawn",
    colour: "#12326d",
    onDark: true,
  },
  {
    slug: "nextlog",
    title: "NextLog",
    year: "2026",
    kind: "Internal system",
    status: "live",
    meta: "April to November 2026",
    tools: ["Laravel", "MySQL", "Chart.js"],
    summary:
      "Warehouse stock, item requests and approvals in one place. Stock only moves when someone approves it.",
    did: [
      "Item requests without an account",
      "Restocking in two steps: verify, then approve",
      "Stock counts that create their own corrections",
      "Excel import that can be undone",
    ],
    picture: "nextlog.webp",
    pictureType: "redrawn",
    colour: "#10b981",
    featured: 1,
  },
  {
    slug: "hyperpartisan-news-detector",
    title: "Hyperpartisan News Detector",
    shortTitle: "Hyperpartisan",
    year: "2026",
    kind: "Final project",
    status: "none",
    meta: "October 2025 to July 2026",
    tools: ["Python", "machine learning"],
    summary:
      "Paste an article or a link. It flags biased writing and shows the sentences that gave it away.",
    did: [
      "Text processing in Indonesian and English",
      "Models trained and evaluated for text classification",
      "An API that returns the prediction",
    ],
    picture: "hyper.webp",
    pictureType: "redrawn",
    colour: "#c9b6ff",
    featured: 2,
  },
  {
    slug: "auto-reporting-app",
    title: "Auto Reporting App",
    year: "2025",
    kind: "Internal system",
    status: "none",
    meta: "PT Parama Data Unit, February to June 2025",
    tools: ["React", "Next.js"],
    summary:
      "Staff fill in one form. The app adds the rest from the company’s API and delivers the daily PDF.",
    did: [
      "A responsive React interface for the forms",
      "Next.js API routes connected to the internal company API",
      "An automated workflow that generates and delivers the PDF",
    ],
    picture: "report.webp",
    pictureType: "redrawn",
    colour: "#f05a28",
  },
  {
    slug: "i-boss",
    title: "I-Boss",
    year: "2025",
    kind: "Internal system",
    status: "none",
    meta: "PT Gamatechno Indonesia, September 2024 to March 2025",
    tools: ["Laravel", "AJAX"],
    summary: "One place for the tax documents of suppliers, customers and individuals.",
    did: [
      "Back-end features in Laravel",
      "Faster database queries",
      "AJAX for real-time interactions",
      "Validation and authorization",
    ],
    picture: "tax-documents.webp",
    pictureType: "redrawn",
    colour: "#ffc512",
  },
];

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.featured! - b.featured!);

export const statusLabel = (project: Project) =>
  project.status === "live"
    ? "Live in production"
    : project.status === "development"
      ? "In development"
      : null;

export const pictureNote = (project: Project) => {
  if (project.pictureType === "homepage") return null;
  return project.kind === "Internal system"
    ? "Internal system. Screen redrawn with sample data."
    : "Screen redrawn with sample data.";
};

/** The address of a project's sheet on the page. */
export const sheetId = (project: Project) => `project-${project.slug}`;
