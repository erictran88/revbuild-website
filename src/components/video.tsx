"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

/** Nothing is loaded from YouTube until the visitor presses play. */
export function Video({ id, title, play }: { id: string; title: string; play: string }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" className="aspect-video w-full rounded-sm" />;
  }
  return (
    <button
      type="button"
      aria-label={`${play}: ${title}`}
      onClick={() => { trackEvent("video_play", { video: id }); setPlaying(true); }}
      className="wash group grid aspect-video w-full cursor-pointer place-items-center rounded-sm"
    >
      <span className="grid size-14 place-items-center rounded-full bg-accent transition-colors group-hover:bg-ink">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-0.5 size-6 fill-white"><path d="M7 4.5v15l13-7.5z" /></svg>
      </span>
    </button>
  );
}
