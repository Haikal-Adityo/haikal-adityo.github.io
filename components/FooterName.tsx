"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { hasMotion } from "@/lib/morph";
import { useNear } from "@/lib/near";
import { loadFontOf, type Trace, trace, whenDrawn } from "@/lib/trace";
import styles from "./Footer.module.css";

const TechText = dynamic(() => import("./react-bits/TechText"), { ssr: false });

const INK = "#0a0a0b";

/** The name across the full width, cropped by the bottom edge. Phones only show the first name. */
export function FooterName({ firstName, lastName }: { firstName: string; lastName: string }) {
  const textRef = useRef<HTMLSpanElement>(null);
  const near = useNear(textRef);
  const [found, setFound] = useState<(Trace & { text: string }) | null>(null);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const element = textRef.current;
    if (!near || !element || !hasMotion()) return;
    let alive = true;
    const phone = matchMedia("(max-width: 760px)");
    const observer = new ResizeObserver(() => {
      const text = phone.matches ? firstName : `${firstName} ${lastName}`;
      const next = trace(element, text);
      setFound(next && { ...next, text });
    });
    loadFontOf(element, firstName + lastName).then(() => {
      if (alive) observer.observe(element);
    });
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, [near, firstName, lastName]);

  useEffect(() => {
    if (!textRef.current || !found || covered) return;
    return whenDrawn(textRef.current, 1, () => setCovered(true));
  }, [found, covered]);

  return (
    <div className={styles.name} aria-hidden="true">
      <span ref={textRef} className={covered ? styles.covered : undefined}>
        {firstName}
        <span className={styles.lastName}> {lastName}</span>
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
              text={found.text}
              fontSize={found.fontSize}
              letterSpacing={found.letterSpacing}
              align="left"
              color={INK}
              accentColor={INK}
              reach={Math.max(110, found.width * 0.12)}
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
