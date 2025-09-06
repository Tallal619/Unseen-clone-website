"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Full-screen entry gate with eyes following the cursor.
 * Props:
 *  - onEnter(withAudio: boolean)
 *  - bg: Tailwind bg class for the backdrop (default rose-100 vibe)
 *  - className: extra classes (z-index, etc.)
 */
export default function EyesGate({ onEnter, bg = "bg-rose-100", className = "" }) {
  const wrapRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Cursor-follow logic
  useEffect(() => {
    const wrap = wrapRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    if (!wrap || !left || !right) return;

    const maxOffset = 10; // px pupil travel
    function move(e) {
      const rect = wrap.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      [left, right].forEach((eye) => {
        const r = eye.getBoundingClientRect();
        const cx = r.left - rect.left + r.width / 2;
        const cy = r.top - rect.top + r.height / 2;

        let dx = mx - cx;
        let dy = my - cy;
        const len = Math.hypot(dx, dy) || 1;

        dx = (dx / len) * Math.min(maxOffset, len);
        dy = (dy / len) * Math.min(maxOffset, len);

        eye.style.setProperty("--tx", `${dx}px`);
        eye.style.setProperty("--ty", `${dy}px`);
      });
    }

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className={`${bg} ${className} fixed inset-0 z-[999] text-neutral-900 grid place-items-center px-6`}
      role="dialog"
      aria-modal="true"
    >
      <div className="max-w-xl text-center select-none">
        {/* Eyes */}
        <div
          ref={wrapRef}
          className="mx-auto mb-6 w-[180px] h-[120px] relative"
          aria-hidden="true"
        >
          {/* eye whites */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[84px] h-[84px] rounded-full bg-white border-2 border-neutral-900" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[84px] h-[84px] rounded-full bg-white border-2 border-neutral-900" />
          {/* pupils (transform via CSS vars set from JS) */}
          <div
            ref={leftRef}
            className="absolute left-[8px] top-1/2 -translate-y-1/2 w-[84px] h-[84px] rounded-full"
          >
            <div
              className="absolute left-1/2 top-1/2 w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-900"
              style={{
                transform:
                  "translate(calc(-50% + var(--tx,0px)), calc(-50% + var(--ty,0px)))",
              }}
            />
          </div>
          <div
            ref={rightRef}
            className="absolute right-[8px] top-1/2 -translate-y-1/2 w-[84px] h-[84px] rounded-full"
          >
            <div
              className="absolute left-1/2 top-1/2 w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-900"
              style={{
                transform:
                  "translate(calc(-50% + var(--tx,0px)), calc(-50% + var(--ty,0px)))",
              }}
            />
          </div>
        </div>

        <h1 className="text-sm tracking-widest font-medium">UNSEEN STUDIO®</h1>
        <p className="mt-3 text-neutral-700">
          A brand, digital and motion studio creating refreshingly unexpected ideas and
          striking visuals that help bold brands cut through the noise.
        </p>

        <div className="mt-6">
          <button
            onClick={() => onEnter?.(true)}
            className="inline-flex items-center gap-2 rounded-full bg-neutral-900 text-white px-5 py-2.5 text-sm hover:opacity-90"
          >
            Enter <span aria-hidden>➜</span>
          </button>
        </div>

        <div className="mt-5">
          <button
            onClick={() => onEnter?.(false)}
            className="text-xs underline underline-offset-4 decoration-neutral-700 hover:decoration-neutral-900"
          >
            ENTER WITHOUT AUDIO
          </button>
        </div>

        {/* keep SR users informed during hydration */}
        {!mounted && <div className="sr-only" aria-live="polite">Loading…</div>}
      </div>
    </div>
  );
}

