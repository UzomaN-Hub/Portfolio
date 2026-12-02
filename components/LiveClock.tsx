"use client";
import { useSyncExternalStore } from "react";

function subscribe(cb: () => void) {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
}
const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: "Africa/Lagos" });

/** Real local time in Nigeria, ticking every second. Empty on the server to avoid a mismatch. */
export function LiveClock() {
  const t = useSyncExternalStore(subscribe, () => fmt.format(new Date()), () => "");
  return <span className="tabular">{t ? `${t} WAT` : " "}</span>;
}
