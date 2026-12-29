"use client";

import { useEffect } from "react";
import { morph } from "@/lib/morph";

/** The picture that grows into the sheet, and back. Only one element may have it at a time. */
const NAME = "project-picture";

const openSheet = () => document.querySelector<HTMLElement>("section[data-sheet]:target");
const isVisible = (element: Element | null | undefined): element is HTMLElement =>
  Boolean(element && element.getClientRects().length);

/** The picture on screen that stands for this link. */
function pictureOf(link: HTMLElement) {
  const places = [
    link.querySelector("img"),
    link.closest("article")?.querySelector("img"),
    document.querySelector("[data-open] > [data-shown] img"),
  ];
  return places.find(isVisible);
}

/**
 * Sheets open and close through the address, so they work without this
 * component. It adds the growing picture, Escape, and care for the focus.
 */
export function SheetControl() {
  useEffect(() => {
    const listeners = new AbortController();
    const { signal } = listeners;
    let shown: HTMLElement | null = null;
    let opener: HTMLElement | null = null;
    /** Opened by a link on this page, so the Back button closes it. */
    let canGoBack = false;
    let busy = false;

    /** Brings the page in line with the address, whoever changed it. */
    const sync = () => {
      const sheet = openSheet();
      if (sheet === shown) return;
      shown = sheet;
      for (const element of document.querySelectorAll<HTMLElement>("header, #menu, main")) {
        element.inert = Boolean(sheet);
      }
      if (sheet) {
        sheet.querySelector<HTMLElement>("[data-close]")?.focus({ preventScroll: true });
      } else {
        canGoBack = false;
        opener?.focus({ preventScroll: true });
        opener = null;
      }
    };

    const open = async (link: HTMLAnchorElement, sheet: HTMLElement) => {
      busy = true;
      const from = pictureOf(link);
      const to = sheet.querySelector("img");
      if (to) {
        // The sheet is hidden, so its picture has not loaded yet. Give it a moment.
        const loader = new Image();
        loader.src = to.src;
        await Promise.race([
          loader.decode().catch(() => {}),
          new Promise((resolve) => setTimeout(resolve, 400)),
        ]);
        to.loading = "eager";
      }
      if (from) from.style.viewTransitionName = NAME;
      const { finished } = morph(() => {
        if (from) from.style.viewTransitionName = "";
        if (to) to.style.viewTransitionName = NAME;
        location.hash = link.hash;
        canGoBack = true;
        // Some links are copies for the mouse only. Return the focus to the real one.
        opener = link.closest("[aria-hidden]")
          ? (link
              .closest("article, section")
              ?.querySelector<HTMLElement>(`a[href="${link.hash}"]:not([aria-hidden])`) ?? null)
          : link;
        sync();
      });
      await finished;
      if (to) to.style.viewTransitionName = "";
      busy = false;
    };

    const close = async (sheet: HTMLElement) => {
      busy = true;
      const from = sheet.querySelector("img");
      const to = opener && pictureOf(opener);
      if (from) from.style.viewTransitionName = NAME;
      const { finished } = morph(async () => {
        if (from) from.style.viewTransitionName = "";
        if (to) to.style.viewTransitionName = NAME;
        if (canGoBack) {
          await new Promise<void>((resolve) => {
            addEventListener("hashchange", () => resolve(), { once: true });
            setTimeout(resolve, 500);
            history.back();
          });
        } else {
          // Opened from outside: there is nothing to go back to on this page.
          location.replace("#projects");
        }
        sync();
      });
      await finished;
      if (to) to.style.viewTransitionName = "";
      busy = false;
    };

    document.addEventListener(
      "click",
      (event) => {
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
        // Leave "open in a new tab" and the like to the browser.
        if (!link || event.button || event.ctrlKey || event.metaKey || event.shiftKey) return;
        const sheet = openSheet();
        const target = document.getElementById(link.hash.slice(1));
        if (sheet && link.matches("[data-close]")) {
          event.preventDefault();
          if (!busy) close(sheet);
        } else if (target?.matches("[data-sheet]")) {
          event.preventDefault();
          if (!busy) open(link, target);
        }
      },
      { signal },
    );
    addEventListener(
      "keydown",
      (event) => {
        const sheet = openSheet();
        if (event.key === "Escape" && sheet && !busy) close(sheet);
      },
      { signal },
    );
    addEventListener("hashchange", sync, { signal });
    sync();
    return () => listeners.abort();
  }, []);

  return null;
}
