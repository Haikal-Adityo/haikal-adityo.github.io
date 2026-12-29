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
    const uncover = () => {
      if (isCovered()) return;
      removeEventListener("scroll", uncover);
      setFolds("mount");
    };
    const request = requestAnimationFrame(() => {
      if (!above) {
        if (title.getBoundingClientRect().top > innerHeight) setFolds("scroll");
      } else if (isCovered()) {
        // Load it now, so it is there in time.
        import("./FoldedTitle");
        addEventListener("scroll", uncover, { passive: true });
      }
    });
    return () => {
      cancelAnimationFrame(request);
      removeEventListener("scroll", uncover);
    };
  }, [introDone]);

  return (
    <h2 ref={titleRef} id={id} className={`${styles.title} ${className ?? ""}`}>
      {folds ? <FoldedTitle text={text} trigger={folds} foldStyle={foldStyle} bends={bends} /> : text}
    </h2>
  );
}
