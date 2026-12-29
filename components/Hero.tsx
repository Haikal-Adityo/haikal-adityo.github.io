import Image from "next/image";
import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { projects, sheetId } from "@/data/projects";
import { smallPicture } from "@/lib/pictures";
import { wallColumns } from "@/lib/wall";
import { CollabLink } from "./CollabLink";
import styles from "./Hero.module.css";
import { HeroName } from "./HeroName";
import { HeroStage } from "./HeroStage";

const columns = wallColumns(projects.filter((project) => project.pictureType === "redrawn"));
const nameLines = [profile.firstName, profile.lastName];

export function Hero() {
  return (
    <HeroStage>
      <div className={styles.hero}>
        <div className={styles.say}>
          <HeroName lines={nameLines} />
          <p className={styles.lede}>{profile.lede}</p>
          <p className={styles.actions}>
            <a className={styles.primary} href="#work">
              See my work
            </a>
            <CollabLink />
          </p>
        </div>

        <div className={styles.wall}>
          <div className={styles.tilt}>
            {columns.map((column, columnIndex) => (
              <div
                key={columnIndex}
                className={styles.column}
                style={{ "--i": columnIndex } as CSSProperties}
              >
                {/* Twice, so the column can loop. Only the first set is announced and focusable. */}
                {[...column, ...column].map((project, index) => {
                  const isCopy = columnIndex > 0 || index >= column.length;
                  return (
                    <a
                      key={index}
                      href={`#${sheetId(project)}`}
                      aria-label={`Open ${project.title}`}
                      aria-hidden={isCopy || undefined}
                      tabIndex={isCopy ? -1 : undefined}
                    >
                      <Image
                        src={smallPicture(project)}
                        alt=""
                        width={800}
                        height={500}
                        loading="eager"
                      />
                    </a>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </HeroStage>
  );
}
