"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { useFrame } from "@/lib/frame";
import { useIntroDone } from "@/lib/intro";
import { clamp, ease, follow } from "@/lib/maths";
import { hasMotion } from "@/lib/morph";
import styles from "./Hero.module.css";

/** Drives the hero: the wall drifts, leans with the pointer, and opens up on scroll. */
export function HeroStage({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLElement>(null);
  const introDone = useIntroDone();
  const scene = useRef<{
    height: number;
    wall: HTMLElement;
    tilt: HTMLElement;
    say: HTMLElement;
    columns: { element: HTMLElement; loop: number }[];
  }>(null);
  const motion = useRef({ open: 0, drift: 0, leanX: 0, leanY: 0, pointerX: 0, pointerY: 0 });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !introDone || !hasMotion()) return;
    const find = (selector: string) => stage.querySelector<HTMLElement>(selector)!;

    const measure = () => {
      scene.current = {
        height: find(`.${styles.hero}`).clientHeight,
        wall: find(`.${styles.wall}`),
        tilt: find(`.${styles.tilt}`),
        say: find(`.${styles.say}`),
        columns: [...stage.querySelectorAll<HTMLElement>(`.${styles.column}`)].map((element) => ({
          element,
          // Every column holds its pictures twice, so it repeats after half its height.
          loop: element.offsetHeight / 2,
        })),
      };
    };
    const observer = new ResizeObserver(measure);
    observer.observe(stage);

    const phone = matchMedia("(max-width: 760px)");
    const onPointer = (event: PointerEvent) => {
      const flat = phone.matches || event.pointerType !== "mouse";
      motion.current.pointerX = flat ? 0 : event.clientX / innerWidth - 0.5;
      motion.current.pointerY = flat ? 0 : event.clientY / innerHeight - 0.5;
    };
    addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      observer.disconnect();
      removeEventListener("pointermove", onPointer);
    };
  }, [introDone]);

  useFrame(stageRef, introDone, (elapsed) => {
    if (!scene.current) return;
    const { height, wall, tilt, say, columns } = scene.current;
    // By now the first project panel covers the hero. A phone can then forget the wall.
    const isCovered = scrollY > height * 1.8;
    wall.style.visibility = isCovered && innerWidth <= 760 ? "hidden" : "";
    if (isCovered) return;

    const m = motion.current;
    m.open += (clamp(scrollY / (height * 0.75)) - m.open) * follow(0.14, elapsed);
    m.leanX += (m.pointerX - m.leanX) * follow(0.06, elapsed);
    m.leanY += (m.pointerY - m.leanY) * follow(0.06, elapsed);
    // Hold still while someone aims at a picture.
    if (!tilt.matches(":hover, :focus-within")) m.drift += elapsed * 0.012;

    const open = String(ease(m.open));
    wall.style.setProperty("--open", open);
    tilt.style.setProperty("--open", open);
    tilt.style.setProperty("--lean-x", String(m.leanX));
    tilt.style.setProperty("--lean-y", String(m.leanY));
    say.style.transform = `translateY(${-m.open * height * 0.16}px)`;
    columns.forEach(({ element, loop }, i) => {
      const odd = i % 2 === 1;
      const moved = m.drift * (odd ? 1 : 0.72) + i * 90 + m.open * height * 0.35;
      // Always between one loop up and none, so both ends of a column stay out of sight.
      // The even ones start halfway, where the CSS puts them.
      const y = odd ? -(moved % loop) : ((moved + loop / 2) % loop) - loop;
      element.style.transform = `translateY(${y}px)`;
    });
  });

  return (
    <section
      ref={stageRef}
      className={styles.stage}
      id="top"
      // The opened wall covers the text, so go back up when a link in it gets the focus.
      onFocus={(event) => {
        const inText = event.target.closest(`.${styles.say}`);
        if (inText && hasMotion() && event.target.matches(":focus-visible")) scrollTo({ top: 0 });
      }}
    >
      {children}
    </section>
  );
}
