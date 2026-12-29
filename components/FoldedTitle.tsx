"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import FoldText from "./react-bits/FoldText";

gsap.registerPlugin(ScrollTrigger);

let request = 0;

/** All titles mount together, so measure their positions once, after the last one. */
function refreshSoon() {
  cancelAnimationFrame(request);
  request = requestAnimationFrame(() => {
    ScrollTrigger.refresh();
    addEventListener("scroll", stopWhenDone, { passive: true });
  });
}

/** Each title unfolds once. After the last one, ScrollTrigger has nothing left to watch. */
function stopWhenDone() {
  if (ScrollTrigger.getAll().some(({ progress }) => progress === 0)) return;
  removeEventListener("scroll", stopWhenDone);
  ScrollTrigger.disable();
}

type Props = {
  text: string;
  trigger: "scroll" | "mount";
  foldStyle: "paper" | "blinds";
  bends: boolean;
};

export default function FoldedTitle({ text, trigger, foldStyle, bends }: Props) {
  useEffect(() => {
    if (trigger === "scroll") refreshSoon();
  }, [trigger]);

  return (
    <FoldText
      text={text}
      trigger={trigger}
      hinge="top"
      foldStyle={foldStyle}
      stagger={0.03}
      duration={0.7}
      hoverRefold={bends}
      refoldAngle={38}
      refoldRadius={130}
      fontSize="inherit"
      fontWeight="inherit"
    />
  );
}
