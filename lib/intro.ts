import { useSyncExternalStore } from "react";

let done = false;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function markIntroDone() {
  done = true;
  listeners.forEach((listener) => listener());
}

/** True once the page has its final layout, with or without an intro. */
export const useIntroDone = () =>
  useSyncExternalStore(
    subscribe,
    () => done,
    () => false,
  );
