"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

const now = () => formatter.format(new Date());

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 5_000);
  return () => window.clearInterval(id);
}

/** Live San Francisco clock, as in the source header. */
export function LocalTime() {
  const time = useSyncExternalStore(subscribe, now, now);
  return (
    <span className="gg-t-clock" suppressHydrationWarning>
      {time}
    </span>
  );
}
