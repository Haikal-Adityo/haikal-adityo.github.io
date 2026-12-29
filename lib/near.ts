import { type RefObject, useEffect, useState } from "react";

/** True from the moment `target` is about one screen away. For code that can load late. */
export function useNear(target: RefObject<Element | null>) {
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (!target.current || near) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(target.current);
    return () => observer.disconnect();
  }, [target, near]);

  return near;
}
