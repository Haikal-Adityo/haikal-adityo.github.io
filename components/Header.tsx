"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import { profile, sections } from "@/data/profile";
import { hasMotion } from "@/lib/morph";
import button from "./Button.module.css";
import { CollabLink } from "./CollabLink";
import styles from "./Header.module.css";

/** `home` goes in front of the section links, for a page that does not have the sections. */
export function Header({ home = "" }: { home?: string }) {
  const barRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  /** The section on screen, and the link under the pointer. */
  const [here, setHere] = useState("");
  const [over, setOver] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  // The look depends on what is behind the bar. Written to the element, not to state.
  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    const spots = [...document.querySelectorAll<HTMLElement>("[data-spot]")];
    const work = document.getElementById("work");
    const ending = document.getElementById("contact");

    const update = () => {
      let spot = "";
      // The hero's wall is black once it has opened.
      let dark =
        hasMotion() &&
        scrollY > innerHeight * 0.5 &&
        (work?.getBoundingClientRect().top ?? 0) > 44;
      for (const element of spots) {
        const { top, bottom } = element.getBoundingClientRect();
        if (top < innerHeight * 0.45) spot = element.dataset.spot ?? "";
        if (element.dataset.dark !== undefined && top < 44 && bottom > 44) dark = true;
      }
      bar.toggleAttribute("data-floating", scrollY > 60);
      bar.toggleAttribute("data-on-dark", dark);
      bar.toggleAttribute(
        "data-away",
        (ending?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.3,
      );
      setHere(spot);
    };

    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  // Slide the highlight under the hovered link, or under the current section.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const place = () => {
      const link = nav.querySelector<HTMLElement>(`a[href="${home}${over || here}"]`);
      nav.style.setProperty("--shown", link ? "1" : "0");
      if (!link) return;
      nav.style.setProperty("--x", `${link.offsetLeft}px`);
      nav.style.setProperty("--w", `${link.offsetWidth}px`);
    };
    place();
    // The links change width when the font arrives.
    const observer = new ResizeObserver(place);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [here, over, home]);

  useEffect(() => {
    if (!menuOpen) return;
    const page = document.documentElement;
    const main = document.querySelector("main");
    const wide = matchMedia("(min-width: 761px)");
    const close = () => setMenuOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      menuButtonRef.current?.focus();
    };
    page.style.overflow = "hidden";
    if (main) main.inert = true;
    addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      page.style.overflow = "";
      if (main) main.inert = false;
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const toTop = (event: MouseEvent) => {
    closeMenu();
    if (home) return;
    event.preventDefault();
    history.replaceState(null, "", location.pathname + location.search);
    scrollTo({ top: 0, behavior: hasMotion() ? "smooth" : "instant" });
  };

  return (
    <>
      <header ref={barRef} className={styles.bar} data-menu={menuOpen || undefined}>
        <a className={styles.name} href={home || "#top"} onClick={toTop}>
          {profile.name}
        </a>
        <nav ref={navRef} className={styles.nav} aria-label="Main">
          <i className={styles.highlight} aria-hidden="true" />
          {sections.map(({ label, href }) => (
            <a
              key={href}
              href={home + href}
              aria-current={here === href || undefined}
              onPointerEnter={() => setOver(href)}
              onPointerLeave={() => setOver("")}
            >
              {label}
            </a>
          ))}
        </nav>
        <CollabLink className={`${button.button} ${styles.collab}`} />
        <button
          ref={menuButtonRef}
          className={styles.menuButton}
          type="button"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i />
          <i />
        </button>
      </header>
      <nav
        className={styles.menu}
        id="menu"
        aria-label="Menu"
        data-open={menuOpen || undefined}
        inert={!menuOpen}
        // Any link in it leaves the menu.
        onClick={closeMenu}
      >
        {sections.map(({ label, href }) => (
          <a key={href} href={home + href}>
            {label}
          </a>
        ))}
        <CollabLink />
      </nav>
    </>
  );
}
