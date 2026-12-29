"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useIntroDone } from "@/lib/intro";
import { hasMotion } from "@/lib/morph";
import { endOfSheetAbove } from "./Deck";
import styles from "./Title.module.css";

const FoldedTitle = dynamic(() => import("./FoldedTitle"), { ssr: false });

type Props = {
  text: string;
  id?: string;
  className?: string;
  /** "blinds" folds each letter in two halves. */
  foldStyle?: "paper" | "blinds";
  /** Letters bend away from the mouse. */
  bends?: boolean;
};

/**
 * A section title that unfolds when it scrolls into view, or in a deck, when the
 * sheet above lifts off it. It is plain text in
 * the HTML, and stays plain if the page opens at or below it, so it never blinks.
 *
 * Folding takes four 3D pieces per letter. Touch screens cannot bend the letters
 * afterwards, so there the pieces only exist while the title unfolds.
 */
export function Title({ text, id, className, foldStyle = "paper", bends = true }: Props) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const introDone = useIntroDone();
  const [folds, setFolds] = useState<"scroll" | "mount" | null>(null);

  useEffect(() => {
    const title = titleRef.current;
    if (!introDone || !title || !hasMotion()) return;
    const above = endOfSheetAbove(title);
    const isCovered = () =>
      above!.getBoundingClientRect().top > title.getBoundingClientRect().bottom + 30;
    const isTouch = !matchMedia("(hover: hover)").matches;
    let timer: ReturnType<typeof setTimeout>;
    const unfold = () => {
      setFolds("mount");
      if (isTouch) timer = setTimeout(() => setFolds(null), 1200 + text.length * 30);
    };
    const uncover = () => {
      if (isCovered()) return;
      removeEventListener("scroll", uncover);
      unfold();
    };
    // Just before it comes into view.
    const arrival = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        arrival.disconnect();
        unfold();
      },
      { rootMargin: "0px 0px 60px" },
    );
    const request = requestAnimationFrame(() => {
      if (!above) {
        if (title.getBoundingClientRect().top <= innerHeight) return;
        if (!isTouch) return setFolds("scroll");
        import("./FoldedTitle");
        arrival.observe(title);
      } else if (isCovered()) {
        // Load it now, so it is there in time.
        import("./FoldedTitle");
        addEventListener("scroll", uncover, { passive: true });
      }
    });
    return () => {
      cancelAnimationFrame(request);
      clearTimeout(timer);
      arrival.disconnect();
      removeEventListener("scroll", uncover);
    };
  }, [introDone, text]);

  return (
    <h2 ref={titleRef} id={id} className={`${styles.title} ${className ?? ""}`}>
      {folds ? <FoldedTitle text={text} trigger={folds} foldStyle={foldStyle} bends={bends} /> : text}
    </h2>
  );
}
