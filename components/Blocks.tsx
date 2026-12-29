"use client";

import Image from "next/image";
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { useFrame } from "@/lib/frame";
import { clamp } from "@/lib/maths";
import { hasMotion } from "@/lib/morph";
import { useNear } from "@/lib/near";
import styles from "./Blocks.module.css";
import type { Pile } from "./pile";

type Block = {
  width: number;
  height: number;
  /** Corner radius. */
  round: number;
  colour?: string;
  content: ReactNode;
  className?: string;
};

/** Interface parts, drawn for a column of about 585px and scaled to the real one. */
const blocks: Block[] = [
  { width: 190, height: 76, round: 15, colour: "#0a0a0b", className: styles.light, content: "Publish" },
  { width: 124, height: 68, round: 34, colour: "#2f9e5b", className: styles.toggle, content: <u /> },
  { width: 270, height: 72, round: 15, className: styles.search, content: "Search projects" },
  {
    width: 214,
    height: 150,
    round: 18,
    colour: "#f05a28",
    content: (
      <svg viewBox="0 0 214 150" stroke="#fff" strokeWidth="7" strokeLinejoin="round">
        <path d="M24 112c26-4 30-44 54-44s26 26 48 22 34-54 64-58" />
      </svg>
    ),
  },
  { width: 232, height: 145, round: 18, content: <Picture name="nextlog" /> },
  { width: 100, height: 100, round: 50, colour: "#f0b323", className: styles.initials, content: "HA" },
  {
    width: 112,
    height: 112,
    round: 22,
    colour: "#0b3d32",
    className: `${styles.light} ${styles.code}`,
    content: "</>",
  },
  { width: 158, height: 64, round: 32, colour: "#b9dfae", content: "200 OK" },
  {
    width: 84,
    height: 84,
    round: 20,
    colour: "#c9b6ff",
    content: (
      <svg viewBox="0 0 84 84" stroke="#0a0a0b" strokeWidth="8" strokeLinejoin="round">
        <path d="M24 44l13 13 25-29" />
      </svg>
    ),
  },
  { width: 120, height: 120, round: 22, colour: "#f9c896", className: styles.letters, content: "Aa" },
  {
    width: 196,
    height: 132,
    round: 18,
    content: (
      <svg viewBox="0 0 196 132" strokeWidth="13">
        <path d="M28 34h64" stroke="#0a0a0b" />
        <path d="M28 66h138M28 98h100" stroke="#d9dade" />
      </svg>
    ),
  },
  { width: 232, height: 145, round: 18, content: <Picture name="hyper" /> },
];

function Picture({ name }: { name: string }) {
  return <Image src={`/projects/small/${name}.webp`} alt="" width={800} height={500} />;
}

/**
 * Building blocks that drop into the footer and pile up. Drag one with the
 * mouse to throw it. A click or tap makes it hop, and flips the toggle.
 */
export function Blocks({ className }: { className: string }) {
  const areaRef = useRef<HTMLDivElement>(null);
  const near = useNear(areaRef);
  const pile = useRef<Pile>(null);
  const press = useRef({ x: 0, y: 0, moved: 0, index: -1 });
  const [ready, setReady] = useState(false);

  // The physics library loads when the footer is close, and the pile starts over on a new size.
  useEffect(() => {
    const area = areaRef.current;
    if (!near || !area) return;
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;
    let size = "";
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(build, pile.current ? 200 : 0);
    });
    const build = async () => {
      const { clientWidth: width, clientHeight: height } = area;
      if (!width || !height || size === `${width}x${height}`) return;
      size = `${width}x${height}`;
      const { createPile } = await import("./pile");
      if (!alive) return;
      pile.current?.clear();
      const scale = Math.min(width / 585, Math.sqrt(height / 700));
      area.style.setProperty("--scale", String(scale));
      pile.current = createPile({
        elements: [...area.children] as HTMLElement[],
        blocks,
        width,
        height,
        scale,
      });
      if (!hasMotion()) pile.current.settle();
      setReady(true);
    };
    observer.observe(area);
    return () => {
      alive = false;
      clearTimeout(timer);
      observer.disconnect();
      pile.current?.clear();
      pile.current = null;
    };
  }, [near]);

  useFrame(areaRef, ready, (elapsed) => {
    const area = areaRef.current;
    // Wait until the column is well in view, so nobody misses the drop.
    if (!area || !hasMotion() || area.getBoundingClientRect().top > innerHeight * 0.72) return;
    // Nor while another sheet lies on top.
    if (area.closest("[data-covered]")) return;
    // Nothing moves behind the email window.
    if (document.querySelector("dialog[open]")) return;
    pile.current?.step(elapsed);
  });

  const inside = (event: React.PointerEvent) => {
    const box = areaRef.current!.getBoundingClientRect();
    return {
      x: clamp(event.clientX - box.left, 8, box.width - 8),
      y: Math.min(event.clientY - box.top, box.height - 8),
    };
  };

  const release = (event: React.PointerEvent, index: number) => {
    pile.current?.drop();
    const { moved, index: pressed } = press.current;
    press.current.index = -1;
    if (event.type !== "pointerup" || pressed !== index || moved >= 6 || !hasMotion()) return;
    const face = areaRef.current?.children[index].firstElementChild;
    if (face?.classList.contains(styles.toggle)) face.toggleAttribute("data-off");
    pile.current?.hop(index);
  };

  return (
    <div ref={areaRef} className={`${styles.area} ${className}`} aria-hidden="true">
      {blocks.map((block, index) => (
        <div
          key={index}
          className={styles.block}
          style={{ "--width": `${block.width}px`, "--height": `${block.height}px` } as CSSProperties}
          onPointerDown={(event) => {
            press.current = { x: event.clientX, y: event.clientY, moved: 0, index };
            // Touch does not drag, so a finger on a block still scrolls the page.
            if (event.pointerType !== "mouse" || event.button || !hasMotion()) return;
            event.preventDefault();
            event.currentTarget.setPointerCapture(event.pointerId);
            pile.current?.grab(index, inside(event));
          }}
          onPointerMove={(event) => {
            const start = press.current;
            if (start.index !== index) return;
            start.moved = Math.max(
              start.moved,
              Math.hypot(event.clientX - start.x, event.clientY - start.y),
            );
            pile.current?.drag(inside(event));
          }}
          onPointerUp={(event) => release(event, index)}
          onPointerCancel={(event) => release(event, index)}
        >
          <div
            className={`${styles.face} ${block.className ?? ""}`}
            style={{ background: block.colour, borderRadius: block.round }}
          >
            {block.content}
          </div>
        </div>
      ))}
    </div>
  );
}
