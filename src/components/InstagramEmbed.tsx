"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

/** Instagram's own profile embed at full height, so the area around it does the scrolling. */
export function InstagramEmbed() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(800);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== "https://www.instagram.com" || event.source !== frame.current?.contentWindow) return;
      try {
        const { type, details } = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (type === "MEASURE" && details?.height > 0) setHeight(details.height);
      } catch {
        // Not a size message.
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={frame}
      src={`${site.instagram}embed/`}
      title="ARISE on Instagram: profile and recent posts"
      loading="lazy"
      scrolling="no"
      style={{ height }}
      className="block w-full"
    />
  );
}
