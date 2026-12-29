import Image from "next/image";
import { type Project, pictureNote, sheetId, statusLabel } from "@/data/projects";
import { largePicture, pictureAlt } from "@/lib/pictures";
import button from "./Button.module.css";
import styles from "./ProjectSheet.module.css";
import { ToolTags } from "./ToolTags";

/** Hidden until the address points at it, so it also works without JavaScript. */
export function ProjectSheet({ project }: { project: Project }) {
  const id = sheetId(project);
  const status = statusLabel(project);
  const note = pictureNote(project);

  return (
    <section
      className={styles.sheet}
      id={id}
      data-sheet
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
    >
      <a className={styles.close} href="#projects" data-close>
        Close
      </a>
      <div className={styles.picture} style={{ background: project.colour }}>
        <Image src={largePicture(project)} alt={pictureAlt(project)} width={1600} height={1000} />
      </div>
      <div className={styles.content}>
        <h2 id={`${id}-title`}>{project.title}</h2>
        <div>
          <p className={styles.summary}>{project.summary}</p>
          <ul className={styles.did}>
            {project.did.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>{project.meta}</p>
          <ToolTags className={styles.tools} tools={project.tools} />
          {status && <p className={project.status === "live" ? styles.live : undefined}>{status}</p>}
          {note && <p className={styles.note}>{note}</p>}
          {project.liveUrl && (
            <a
              className={`${button.button} ${button.big} ${styles.visit}`}
              href={project.liveUrl}
              target="_blank"
              rel="noopener"
            >
              Visit site
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
