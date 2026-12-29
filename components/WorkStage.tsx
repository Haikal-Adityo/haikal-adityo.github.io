"use client";

import { type ReactNode, useRef } from "react";
import { useFrame } from "@/lib/frame";
import { useIntroDone } from "@/lib/intro";
import { clamp, ease } from "@/lib/maths";
import { hasMotion } from "@/lib/morph";
import styles from "./SelectedWork.module.css";

/** Uncovers each panel's picture from below while the panel slides in. */
export function WorkStage({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLElement>(null);
  const introDone = useIntroDone();

  useFrame(stageRef, introDone, () => {
    const stage = stageRef.current;
    // Phones skip this, because it would redraw a large picture on every frame.
    if (!stage || !hasMotion() || innerWidth <= 760) return;
    const { top } = stage.getBoundingClientRect();
    const height = stage.offsetHeight / stage.children.length;
    // From when the panel's top is 62% down the screen until it reaches the top.
    const distance = height * 0.62;
    stage.querySelectorAll<HTMLElement>(`.${styles.picture}`).forEach((picture, i) => {
      const shown = ease(clamp((distance - top - i * height) / distance));
      picture.style.setProperty("--shown", String(shown));
    });
  });

  return (
    <section
      ref={stageRef}
      className={styles.work}
      id="work"
      data-spot="#work"
      aria-label="Selected work"
      // A pinned panel can hold the focus while another one covers it, so go back to it.
      onFocus={(event) => {
        const stage = stageRef.current;
        if (!stage || !hasMotion() || !event.target.matches(":focus-visible")) return;
        const index = [...stage.children].findIndex((panel) => panel.contains(event.target));
        const height = stage.offsetHeight / stage.children.length;
        scrollTo({ top: stage.offsetTop + index * height });
      }}
    >
      {children}
    </section>
  );
}
