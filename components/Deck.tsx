"use client";

import { type FocusEvent, type ReactNode, useEffect, useRef } from "react";
import { useFrame } from "@/lib/frame";
import { useIntroDone } from "@/lib/intro";
import { clamp } from "@/lib/maths";
import { hasMotion } from "@/lib/morph";
import styles from "./Deck.module.css";

/**
 * Sections stacked like sheets of paper, the first one on top. Scrolling past
 * the end of a sheet lifts it off the next one, which lies still below it,
 * rises a little slower, and gets lighter. While that happens, the parts that
 * move have their own layers, so the browser does not redraw a whole section.
 */
export function Deck({ children }: { children: ReactNode }) {
  const deckRef = useRef<HTMLDivElement>(null);
  const introDone = useIntroDone();

  // A sheet taller than the screen has to lie with its top in view, so CSS needs its height.
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        const sheet = target as HTMLElement;
        sheet.style.setProperty("--height", `${sheet.offsetHeight}px`);
      }
    });
    deck.querySelectorAll(`.${styles.sheet}`).forEach((sheet) => observer.observe(sheet));
    return () => observer.disconnect();
  }, []);

  useFrame(deckRef, introDone, () => {
    const deck = deckRef.current;
    if (!deck || !hasMotion()) return;
    const slots = [...deck.children] as HTMLElement[];
    const starts = slots.map((slot) => slot.firstElementChild!.getBoundingClientRect().top);
    slots.slice(1).forEach((slot, i) => {
      const covered = clamp(starts[i + 1] / innerHeight);
      slot.style.setProperty("--covered", String(covered));
      slot.toggleAttribute("data-covered", covered > 0.55);
      slot.toggleAttribute("data-moving", covered > 0 && covered < 1);
      slots[i].style.setProperty("--covers", String(covered));
    });
  });

  // Something can get the focus while a sheet still lies on it, so lift that sheet.
  const onFocus = ({ target }: FocusEvent<HTMLElement>) => {
    const start = target.closest(`.${styles.slot}`)?.firstElementChild;
    if (!start || !hasMotion() || !target.matches(":focus-visible")) return;
    const edge = start.getBoundingClientRect().top;
    if (target.getBoundingClientRect().top < edge) scrollTo({ top: scrollY + edge });
  };

  return (
    <div ref={deckRef} className={styles.deck} onFocus={onFocus}>
      {children}
    </div>
  );
}

/** Marks the end of the sheet that lies on the one `element` is in, if there is one. */
export function endOfSheetAbove(element: Element) {
  const slot = element.closest(`.${styles.slot}`);
  return slot?.previousElementSibling ? slot.firstElementChild : null;
}

export function Sheet({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <div className={styles.slot}>
      {/* Where the sheet above it ends. Links and the header look for the section here. */}
      <div className={styles.start} id={id} data-spot={id && `#${id}`} />
      <div className={styles.sheet}>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
