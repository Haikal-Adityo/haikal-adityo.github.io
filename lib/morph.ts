export type Morph = {
  /** The page has changed, though it may still be moving. */
  changed: Promise<unknown>;
  /** The movement is over. */
  finished: Promise<unknown>;
  /** Jump to the end. */
  skip: () => void;
};

/** Changes the page with a View Transition, or at once where that is not supported. */
export function morph(change: () => void | Promise<void>): Morph {
  if (!document.startViewTransition || !hasMotion()) {
    const changed = Promise.resolve(change());
    return { changed, finished: changed, skip: () => {} };
  }
  const transition = document.startViewTransition(change);
  // A skipped transition rejects `ready`. The change itself still happens.
  transition.ready.catch(() => {});
  return {
    changed: transition.updateCallbackDone.catch(() => {}),
    finished: transition.finished.catch(() => {}),
    skip: () => transition.skipTransition(),
  };
}

/** Set before the first paint by lib/boot.ts, unless the visitor prefers reduced motion. */
export const hasMotion = () => document.documentElement.dataset.motion !== undefined;
