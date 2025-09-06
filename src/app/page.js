"use client";

import { useLayoutEffect, useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import EyesGate from "@/components/EyesGate";
import { Howl } from "howler";
import HeroSection from "@/components/HeroSection";
import FlyingPosters from "@/components/FlyingPosters";

const Scene = dynamic(() => import("@/components/Scene"), { ssr: false });
gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const root = useRef(null);
  const [gateOpen, setGateOpen] = useState(false);
  const soundRef = useRef(null);

  // Build the ambient audio (optional). Put /public/ambient.mp3 or remove Howler entirely.
  useEffect(() => {
    soundRef.current = new Howl({
      src: ["/ambient.mp3"],
      loop: true,
      volume: 0.35,
      html5: true,
    });
    return () => soundRef.current?.unload();
  }, []);

  function handleEnter(withAudio) {
    setGateOpen(true);
    if (withAudio) {
      // start audio right after the UI swaps
      setTimeout(() => soundRef.current?.play(), 80);
      // persist is fine, but we no longer auto-read it on load
      try { localStorage.setItem("unseen-audio", "on"); } catch {}
    } else {
      try { localStorage.setItem("unseen-audio", "off"); } catch {}
    }
  }

  // ⚠️ IMPORTANT: Do NOT auto-open from localStorage.
  // The previous auto-restore block is intentionally removed so the gate always shows on hard refresh.

  // Animations after gate opens
  useLayoutEffect(() => {
    if (!gateOpen) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      tl.fromTo(".hero-title", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 })
        .fromTo(".hero-sub", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, "-=0.35");

      ScrollTrigger.create({
        trigger: ".pin",
        start: "top top",
        end: "+=200vh",
        pin: true,
        scrub: 0.8,
        onUpdate: (self) => gsap.to(".parallax", { yPercent: -20 * self.progress }),
      });
    }, root);
    return () => ctx.revert();
  }, [gateOpen]);

  // Show gate until user clicks "Enter"
  if (!gateOpen) {
    return <EyesGate onEnter={handleEnter} className="z-[999]" />;
  }

  return (
    <div ref={root} className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* HERO SECTION */}
      <div style={{ height: "100vh" }}>
        <HeroSection />
      </div>

      {/* FLYING POSTERS SECTION */}
      <div style={{ height: "150vh", position: "relative" }}>
        <FlyingPosters
          items={[
            'https://picsum.photos/500/500?grayscale',
            'https://picsum.photos/600/600?grayscale',
            'https://picsum.photos/400/400?grayscale',
             'https://picsum.photos/500/500?grayscale',
            'https://picsum.photos/600/600?grayscale',
            'https://picsum.photos/400/400?grayscale',
             'https://picsum.photos/500/500?grayscale',
            'https://picsum.photos/600/600?grayscale',
            'https://picsum.photos/400/400?grayscale',
          ]}
        />
      </div>
    </div>
  );
}
