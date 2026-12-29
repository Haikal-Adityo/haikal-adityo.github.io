"use client";

import { useEffect, useRef } from "react";
import { markIntroDone } from "@/lib/intro";
import styles from "./Intro.module.css";

/** The H of the logo font, 640 wide and 729 tall. */
const H =
  "M0 729V0H132V301H508V0H640V729H508V603C508 499 424 415 320 415S132 499 132 603V729Z";
/** Three wave lengths of 640, deep enough to fill the letter. */
const WAVE =
  "M0 0C107 -52 213 -52 320 0S533 52 640 0S853 -52 960 0S1173 52 1280 0S1493 -52 1600 0S1813 52 1920 0V860H0Z";
const PAD = 34;
const corners = [
  [-PAD, -PAD],
  [640 + PAD, -PAD],
  [-PAD, 729 + PAD],
  [640 + PAD, 729 + PAD],
];

/**
 * A black sheet with the logo being drawn, which then lifts off the page. CSS
 * plays it. This ends it, and lifts the sheet early for anyone who does not wait.
 */
export function Intro() {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = document.documentElement;
    const sheet = sheetRef.current;
    if (!sheet || page.dataset.intro === undefined) {
      markIntroDone();
      return;
    }

    let stopped = false;
    const listeners = new AbortController();

    const finishAfterLift = async () => {
      const lifts = sheet.getAnimations();
      await Promise.allSettled(lifts.map(({ finished }) => finished));
      // Skipping replaces the animation. The new one has its own call.
      if (stopped || lifts.some(({ playState }) => playState !== "finished")) return;
      delete page.dataset.intro;
      listeners.abort();
      markIntroDone();
    };

    const skip = () => {
      if (page.dataset.intro === "lift") return;
      // Already lifting.
      if (sheet.getBoundingClientRect().top < 0) return;
      page.dataset.intro = "lift";
      finishAfterLift();
    };

    for (const type of ["pointerdown", "keydown", "wheel", "touchmove"]) {
      addEventListener(type, skip, { passive: true, signal: listeners.signal });
    }
    finishAfterLift();

    // After a reload the browser goes back to where the visitor was, sometimes only on "load".
    const toTop = () => {
      if (page.dataset.intro === "draw") scrollTo({ top: 0, behavior: "instant" });
    };
    toTop();
    addEventListener("load", toTop, { signal: listeners.signal });

    return () => {
      stopped = true;
      listeners.abort();
    };
  }, []);

  return (
    <div ref={sheetRef} className={styles.sheet} aria-hidden="true">
      <svg className={styles.logo} viewBox="0 0 640 729">
        <mask id="intro-reveal" maskUnits="userSpaceOnUse" x="-20" y="-20" width="680" height="769">
          <path className={styles.reveal} d={H} pathLength={1} />
        </mask>
        <g mask="url(#intro-reveal)">
          <path className={styles.dashes} d={H} />
        </g>
        <clipPath id="intro-letter">
          <path d={H} />
        </clipPath>
        <g clipPath="url(#intro-letter)">
          <g className={`${styles.level} ${styles.behind}`}>
            <path className={styles.wave} d={WAVE} />
          </g>
          <g className={styles.level}>
            <path className={styles.wave} d={WAVE} />
          </g>
        </g>
        <g className={styles.selection}>
          <rect
            className={styles.frame}
            x={-PAD}
            y={-PAD}
            width={640 + PAD * 2}
            height={729 + PAD * 2}
          />
          {corners.map(([x, y]) => (
            <rect
              key={`${x} ${y}`}
              className={styles.corner}
              x={x - 7}
              y={y - 7}
              width="14"
              height="14"
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
