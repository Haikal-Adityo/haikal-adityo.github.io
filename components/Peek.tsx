"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { projects, statusLabel } from "@/data/projects";
import { addFrame, removeFrame } from "@/lib/frame";
import { clamp, follow } from "@/lib/maths";
import { hasMotion } from "@/lib/morph";
import { smallPicture } from "@/lib/pictures";
import styles from "./Peek.module.css";

/**
 * The picture that follows the mouse over anything with `data-peek`, which
 * holds the slug of a project.
 */
export function Peek() {
  const peekRef = useRef<HTMLDivElement>(null);
  /** The pictures are only added once a mouse shows up. */
  const [hasMouse, setHasMouse] = useState(false);
  const [open, setOpen] = useState(false);
  /** Kept after closing, so the picture does not vanish while it closes. */
  const [slug, setSlug] = useState("");
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      setHasMouse(true);
      const target = (event.target as Element).closest<HTMLElement>("[data-peek]");
      setOpen(Boolean(target));
      if (target) setSlug(target.dataset.peek ?? "");
    };
    const onMove = (event: PointerEvent) => {
      pointer.current = { x: event.clientX, y: event.clientY };
    };
    const close = () => setOpen(false);
    addEventListener("pointerover", onOver, { passive: true });
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("hashchange", close);
    document.documentElement.addEventListener("pointerleave", close);
    return () => {
      removeEventListener("pointerover", onOver);
      removeEventListener("pointermove", onMove);
      removeEventListener("hashchange", close);
      document.documentElement.removeEventListener("pointerleave", close);
    };
  }, []);

  useEffect(() => {
    const peek = peekRef.current;
    if (!open || !peek) return;
    // Start at the mouse, not where the last picture closed.
    const at = { ...pointer.current };
    let speed = 0;
    const frame = (elapsed: number) => {
      const before = at.x;
      const share = hasMotion() ? follow(0.16, elapsed) : 1;
      at.x += (pointer.current.x - at.x) * share;
      at.y += (pointer.current.y - at.y) * share;
      // Pixels per 60th of a second, so the tilt is the same on every screen.
      const now = ((at.x - before) / Math.max(elapsed, 1)) * (1000 / 60);
      speed += (now - speed) * follow(0.2, elapsed);
      const x = clamp(at.x + 26, 8, innerWidth - peek.offsetWidth - 8);
      const y = clamp(at.y - peek.offsetHeight / 2, 8, innerHeight - peek.offsetHeight - 8);
      const tilt = hasMotion() ? clamp(speed * 0.35, -9, 9) : 0;
      peek.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg)`;
    };
    frame(0);
    addFrame(frame);
    return () => removeFrame(frame);
  }, [open]);

  return (
    <div ref={peekRef} className={styles.peek} data-open={open || undefined} aria-hidden="true">
      {hasMouse &&
        projects.map((project) => (
          <div key={project.slug} data-shown={project.slug === slug || undefined}>
            <Image src={smallPicture(project)} alt="" width={800} height={500} />
            <span className={project.status === "live" ? styles.live : undefined}>
              {statusLabel(project) ?? project.kind}
            </span>
          </div>
        ))}
    </div>
  );
}
