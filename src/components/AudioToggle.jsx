"use client";

import { Howl } from "howler";
import { useEffect, useRef, useState } from "react";
import { isReducedMotion } from "@/app/lib/motionConfig";

export default function AudioToggle() {
  const soundRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // default to muted; only start when user enables
    soundRef.current = new Howl({
      src: ["/ambient.mpeg"], // put a short loop in public/ambient.mp3
      loop: true,
      volume: 0.4,
      html5: true,
    });
    return () => {
      soundRef.current?.unload();
    };
  }, []);

  const toggle = () => {
    const s = soundRef.current;
    if (!s) return;
    if (!enabled) {
      // respect reduced motion users: also often prefer less sensory load
      if (!isReducedMotion()) s.play();
      setEnabled(true);
    } else {
      s.stop();
      setEnabled(false);
    }
  };

  return (
    <button
      onClick={toggle}
      className="fixed z-50 bottom-4 right-4 px-3 py-2 rounded-full bg-neutral-800/70 hover:bg-neutral-700 text-sm"
      aria-pressed={enabled}
    >
      {enabled ? "Mute" : "Sound on"}
    </button>
  );
}
