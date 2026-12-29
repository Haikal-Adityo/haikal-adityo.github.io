import { type RefObject, useEffect, useEffectEvent } from "react";

type Callback = (elapsed: number) => void;

const callbacks = new Set<Callback>();
let request = 0;
let last = 0;

function tick(now: number) {
  // After a pause (a hidden tab, for example), carry on as if little time went by.
  const elapsed = Math.min(50, now - last);
  last = now;
  callbacks.forEach((callback) => callback(elapsed));
  request = callbacks.size ? requestAnimationFrame(tick) : 0;
}

export function addFrame(callback: Callback) {
  callbacks.add(callback);
  if (!request) {
    last = performance.now();
    request = requestAnimationFrame(tick);
  }
}

export function removeFrame(callback: Callback) {
  callbacks.delete(callback);
}

/**
 * Runs `callback` on every frame while `target` is on screen. All callers share
 * one loop, and the loop stops when nothing needs it.
 */
export function useFrame(target: RefObject<Element | null>, enabled: boolean, callback: Callback) {
  const run = useEffectEvent(callback);

  useEffect(() => {
    const element = target.current;
    if (!enabled || !element) return;
    const frame: Callback = (elapsed) => run(elapsed);
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) addFrame(frame);
      else removeFrame(frame);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      removeFrame(frame);
    };
  }, [target, enabled]);
}
