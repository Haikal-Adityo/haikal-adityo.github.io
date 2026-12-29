"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { hasMotion } from "@/lib/morph";
import { loadFontOf, type Trace, trace, whenDrawn } from "@/lib/trace";
import styles from "./NotFound.module.css";

const TechText = dynamic(() => import("./react-bits/TechText"), { ssr: false });

const INK = "#0a0a0b";
const BLUE = "#2f6bff";

/** Where the 0 starts and ends, halfway to the fours next to it, in em. */
const ZERO = [0.6315, 1.1995];

/**
 * Black, with blue where the 0 is. Tech Text takes one colour for all letters,
 * but it hands it to the canvas, and a canvas takes a gradient as a colour too.
 */
function digitColours({ left, width, fontSize }: Trace) {
  const paint = document.createElement("canvas").getContext("2d");
  if (!paint) return INK;
  const gradient = paint.createLinearGradient(0, 0, width, 0);
  const [start, end] = ZERO.map((em) => (em * fontSize - left) / width);
  gradient.addColorStop(start, INK);
  gradient.addColorStop(start, BLUE);
  gradient.addColorStop(end, BLUE);
  gradient.addColorStop(end, INK);
  return gradient as unknown as string;
}

/** Each digit turns into its outline under the mouse, and can be dragged away. */
export function NotFoundNumber() {
  const textRef = useRef<HTMLSpanElement>(null);
  const [found, setFound] = useState<(Trace & { colours: string }) | null>(null);
  const [covered, setCovered] = useState(false);
  const [draggable, setDraggable] = useState(false);

  useEffect(() => {
    const element = textRef.current;
    if (!element || !hasMotion()) return;
    let alive = true;
    const observer = new ResizeObserver(() => {
      const next = trace(element, "404");
      setFound(next && { ...next, colours: digitColours(next) });
      // Not on touch screens, where a finger on a digit has to scroll the page.
      setDraggable(matchMedia("(hover: hover)").matches);
    });
    loadFontOf(element, "404").then(() => {
      if (alive) observer.observe(element);
    });
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!textRef.current || !found || covered) return;
    return whenDrawn(textRef.current, 1, () => setCovered(true));
  }, [found, covered]);

  return (
    <div className={styles.number} aria-hidden="true">
      <span ref={textRef} className={covered ? styles.covered : undefined}>
        4<b>0</b>4
        {found && (
          <span
            className={styles.overlay}
            style={{
              left: found.left,
              top: found.top,
              width: found.width,
              height: found.height,
            }}
          >
            <TechText
              text="404"
              fontSize={found.fontSize}
              letterSpacing={found.letterSpacing}
              align="left"
              color={found.colours}
              accentColor={INK}
              reach={found.fontSize * 0.5}
              draggable={draggable}
              strokeWidth={1.8}
              dashLength={6}
              dashGap={4}
              sweep="random"
            />
          </span>
        )}
      </span>
    </div>
  );
}
