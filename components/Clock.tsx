"use client";

import { useSyncExternalStore } from "react";

const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  hour: "2-digit",
  minute: "2-digit",
});

const subscribe = (update: () => void) => {
  const timer = setInterval(update, 5000);
  return () => clearInterval(timer);
};

/** The time in Bekasi. Empty in the HTML, because the page is built only once. */
export function Clock() {
  const time = useSyncExternalStore(
    subscribe,
    () => format.format(new Date()),
    () => "",
  );
  return time && `, ${time}`;
}
