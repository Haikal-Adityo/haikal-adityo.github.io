import type { Project } from "@/data/projects";

export const largePicture = (project: Project) => `/projects/${project.picture}`;

/** Only for the projects with a big panel: 1080 x 1500, and it may be cut at the bottom. */
export const phonePicture = (project: Project) => `/projects/phone/${project.picture}`;

/** The 800 x 500 copy made by scripts/make-small-pictures.mjs. */
export const smallPicture = (project: Project) =>
  `/projects/small/${project.picture.replace(/\.[^.]+$/, "")}.webp`;

export const pictureAlt = (project: Project) =>
  `${project.pictureType === "homepage" ? "Homepage of" : "Redrawn screen of"} ${project.title}`;
