"use client";

import { type ReactNode, useRef } from "react";
import { useFrame } from "@/lib/frame";
import { useIntroDone } from "@/lib/intro";
import { clamp, ease, follow, mix } from "@/lib/maths";
import { hasMotion } from "@/lib/morph";
import styles from "./Cutaway.module.css";

/** Distance between two sheets, as a share of a sheet's width. */
const GAP = 0.27;
const GAP_PHONE = 0.3;

/**
 * Scrolling takes the screen apart and puts it back together:
 *   0.10 to 0.30  it tilts and separates
 *   0.32 to 0.86  each sheet is highlighted in turn
 *   0.88 to 0.98  it closes again
 */
export function CutawayStage({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLElement>(null);
  const introDone = useIntroDone();
  const motion = useRef({ progress: 0, lift: 0, pointer: 0 });

  useFrame(stageRef, introDone, (elapsed) => {
    const stage = stageRef.current;
    if (!stage || !hasMotion()) return;
    const find = (name: string) => stage.querySelector<HTMLElement>(`.${name}`)!;
    const title = find(styles.title);
    const camera = find(styles.camera);
    const sheets = [styles.screen, styles.layout, styles.api, styles.data].map(find);
    const labels = stage.querySelectorAll<HTMLElement>(`.${styles.layers} li`);

    const height = find(styles.pin).clientHeight;
    const width = innerWidth;
    const phone = width <= 760;
    const { top, height: length } = stage.getBoundingClientRect();
    const m = motion.current;
    m.progress += (clamp(-top / (length - height)) - m.progress) * follow(0.14, elapsed);
    const p = m.progress;

    const open = ease(clamp((p - 0.1) / 0.2)) * (1 - ease(clamp((p - 0.88) / 0.1)));
    const active = p < 0.3 || p > 0.87 ? -1 : Math.min(3, Math.floor(clamp((p - 0.32) / 0.54) * 4));

    // Bring the highlighted sheet towards the middle of the screen.
    const gap = sheets[0].offsetWidth * (phone ? GAP_PHONE : GAP);
    const lift = active < 0 ? 0 : (1.5 - active) * gap * 0.82;
    m.lift += (lift - m.lift) * follow(0.1, elapsed);

    const x = mix(0, phone ? 0 : width * 0.19, open);
    const y =
      mix(height * (phone ? 0.12 : 0.3), phone ? -height * 0.1 : 0, open) + m.lift * open;
    const scale = mix(phone ? 1 : 1.12, phone ? 0.86 : 1, open);
    const turn = (-36 + (phone ? 0 : m.pointer * 9)) * open;
    camera.style.transform = `translate(${x}px, ${y}px) scale(${scale}) rotateX(${56 * open}deg) rotateZ(${turn}deg)`;

    sheets.forEach((sheet, i) => {
      sheet.style.transform = `translateZ(${(1.5 - i) * mix(2, gap, open)}px)`;
      sheet.style.opacity = active < 0 || active === i ? "1" : "0.16";
    });
    labels.forEach((label, i) => label.toggleAttribute("data-active", i === active));
    title.style.opacity = String(1 - clamp((p - 0.08) / 0.08));
    title.style.transform = `translateY(${-clamp((p - 0.05) / 0.12) * height * 0.12}px)`;
  });

  return (
    <section
      ref={stageRef}
      className={styles.cutaway}
      data-spot="#work"
      data-dark
      aria-labelledby="cutaway-title"
      onPointerMove={(event) => {
        if (event.pointerType === "mouse") motion.current.pointer = event.clientX / innerWidth - 0.5;
      }}
    >
      {children}
    </section>
  );
}
