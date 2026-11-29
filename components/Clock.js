"use client";
import { useEffect, useState } from "react";
export default function Clock({ tz }) {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit" }).format(new Date()));
    f(); const id = setInterval(f, 20000); return () => clearInterval(id);
  }, [tz]);
  return <span>{t || "--:--"}</span>;
}
