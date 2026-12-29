import Image from "next/image";
import type { CSSProperties } from "react";
import { featuredProjects, sheetId } from "@/data/projects";
import { largePicture, phonePicture } from "@/lib/pictures";
import styles from "./SelectedWork.module.css";
import { Title } from "./Title";
import { WorkStage } from "./WorkStage";

export function SelectedWork() {
  return (
    <WorkStage>
      {featuredProjects.map((project) => (
        <article
          key={project.slug}
          className={styles.panel}
          style={
            {
              "--panel": project.colour,
              "--text": project.onDark ? "var(--white)" : "var(--ink)",
            } as CSSProperties
          }
        >
          <Title text={project.shortTitle ?? project.title} foldStyle="blinds" />
          <div className={styles.meta}>
            <p>{project.summary}</p>
            <a href={`#${sheetId(project)}`} aria-label={`Open project: ${project.title}`}>
              Open project
            </a>
          </div>
          {/* The same link again for the mouse, so it is skipped by keyboard and screen readers. */}
          <a
            className={styles.picture}
            href={`#${sheetId(project)}`}
            tabIndex={-1}
            aria-hidden="true"
          >
            <picture>
              <source
                media="(max-width: 560px)"
                srcSet={phonePicture(project)}
                width={1080}
                height={1500}
              />
              <Image src={largePicture(project)} alt="" width={1600} height={1000} />
            </picture>
          </a>
        </article>
      ))}
    </WorkStage>
  );
}
