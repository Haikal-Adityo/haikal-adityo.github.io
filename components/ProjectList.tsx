import Image from "next/image";
import type { CSSProperties } from "react";
import { projects, sheetId } from "@/data/projects";
import { smallPicture } from "@/lib/pictures";
import { ProjectCount } from "./ProjectCount";
import styles from "./ProjectList.module.css";
import { Title } from "./Title";
import { ToolTags } from "./ToolTags";

export function ProjectList() {
  return (
    <section className={styles.list}>
      <div className={styles.head}>
        <Title text="All projects" />
        <ProjectCount count={projects.length} />
      </div>
      <p className={styles.legend}>
        <i className={styles.dot} aria-hidden="true" />
        Live in production
      </p>
      <ul className={styles.rows}>
        {projects.map((project) => (
          <li
            key={project.slug}
            style={
              {
                "--colour": project.colour,
                "--on-colour": project.onDark ? "var(--white)" : "var(--ink)",
              } as CSSProperties
            }
          >
            <a className={styles.row} href={`#${sheetId(project)}`} data-peek={project.slug}>
              <h3>
                {project.title}
                {project.status === "live" && (
                  <sup className={styles.dot}>
                    <span className={styles.hiddenText}>, live in production</span>
                  </sup>
                )}
              </h3>
              <ToolTags className={styles.tools} tools={project.tools} />
              <span className={styles.year}>{project.year}</span>
              <Image
                className={styles.thumb}
                src={smallPicture(project)}
                alt=""
                width={800}
                height={500}
              />
            </a>
            {project.liveUrl && (
              <a
                className={styles.visit}
                href={project.liveUrl}
                target="_blank"
                rel="noopener"
                aria-label={`Visit ${project.title}, opens in a new tab`}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="square"
                  aria-hidden="true"
                >
                  <path d="M6 18L18 6M8 6h10v10" />
                </svg>
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
