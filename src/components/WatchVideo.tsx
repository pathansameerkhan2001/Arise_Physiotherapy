"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { Modal } from "./Modal";

export function WatchVideo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="btn border-2 border-white/80 text-white hover:bg-white hover:text-navy"
      >
        <Icon name="play" className="size-6" />
        Watch Our Center
      </button>
      {open && (
        <Modal label="A look inside ARISE" onClose={() => setOpen(false)} className="bg-navy">
          <video
            src="/video/arise-center.mp4"
            poster="/video/arise-center-poster.jpg"
            width={478}
            height={850}
            autoPlay
            muted
            loop
            playsInline
            controls
            aria-label="Short silent walk through the ARISE reception"
            className="block h-auto max-h-[calc(100dvh-2rem)] w-auto max-w-full"
          />
        </Modal>
      )}
    </>
  );
}
