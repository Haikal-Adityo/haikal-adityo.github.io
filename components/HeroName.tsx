"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useIntroDone } from "@/lib/intro";
import { hasMotion } from "@/lib/morph";
import { loadFontOf, type Trace, trace, whenDrawn } from "@/lib/trace";
import styles from "./Hero.module.css";

const TechText = dynamic(() => import("./react-bits/TechText"), { ssr: false });

const INK = "#0a0a0b";

/** The canvases are taller than the lines, so trim each one where they meet. */
function trim({ fontSize, top, height, baseline }: Trace, isFirst: boolean, isLast: boolean) {
  const above = isFirst ? 0 : Math.max(0, fontSize * 0.02 - top);
  const below = isLast ? 0 : Math.max(0, height - (baseline + fontSize * 0.07 - top));
  return `inset(${above}px 0 ${below}px 0)`;
}

/** The name as a normal heading. Tech Text is laid exactly over it once the page has settled. */
export function HeroName({ lines }: { lines: string[] }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const introDone = useIntroDone();
  const [traces, setTraces] = useState<(Trace | null)[]>([]);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const heading = headingRef.current;
    if (!introDone || !heading || !hasMotion()) return;
    let alive = true;
    const observer = new ResizeObserver(() => {
      const elements = [...heading.children] as HTMLElement[];
      setTraces(elements.map((line, i) => trace(line, lines[i])));
    });
    loadFontOf(heading, lines.join("")).then(() => {
      if (alive) observer.observe(heading);
    });
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, [introDone, lines]);

  useEffect(() => {
    if (!headingRef.current || !traces.length || covered) return;
    return whenDrawn(headingRef.current, traces.length, () => setCovered(true));
  }, [traces, covered]);

  return (
    <h1 ref={headingRef}>
      {lines.map((text, i) => {
        const found = traces[i];
        return (
          <span key={text} className={`${styles.line} ${covered ? styles.covered : ""}`}>
            {text}{" "}
            {found && (
              <span
                className={styles.overlay}
                style={{
                  left: found.left,
                  top: found.top,
                  width: found.width,
                  height: found.height,
                  clipPath: trim(found, i === 0, i === lines.length - 1),
                }}
                aria-hidden="true"
              >
                <TechText
                  text={text}
                  fontSize={found.fontSize}
                  letterSpacing={found.letterSpacing}
                  align="left"
                  color={INK}
                  accentColor={INK}
                  reach={Math.max(90, found.fontSize * 0.62)}
                  draggable={false}
                  sweep={i === 0 ? "random" : false}
                  strokeWidth={1.6}
                  dashLength={5}
                  dashGap={3}
                />
              </span>
            )}
          </span>
        );
      })}
    </h1>
  );
}
