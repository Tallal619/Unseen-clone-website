"use client";

import React, { useEffect, useRef } from "react";
import Spline from "@splinetool/react-spline";

const HeroSection = () => {
  const splineRef = useRef(null);

  // Handle Enter button click to scroll to the next section
  const scrollToNextSection = () => {
    document.getElementById("next-section").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Adjust the FOV and move the scene based on mouse position
  useEffect(() => {
    const handleMouseMove = (event) => {
      if (!splineRef.current) return;

      const { clientX, clientY } = event;

      // Get the width and height of the window
      const width = window.innerWidth;
      const height = window.innerHeight;

      // Calculate the percentage of the mouse position (normalized)
      const xPercent = (clientX / width) - 0.5; // from -0.5 to 0.5
      const yPercent = (clientY / height) - 0.5; // from -0.5 to 0.5

      // Adjust the camera's position dynamically
      const camera = splineRef.current;
      if (camera) {
        camera.setCameraPosition(
          xPercent * 2, // Horizontal FOV adjustment
          yPercent * 2, // Vertical FOV adjustment
          15 + Math.abs(xPercent * 25) // Field of view (FOV) effect
        );
      }
    };

    // Add event listener for mouse movement
    window.addEventListener("mousemove", handleMouseMove);

    // Clean up event listener on component unmount
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section className="min-h-screen relative">
      {/* Spline Scene (Interactive 3D banner) */}
      <Spline
        ref={splineRef}
        scene="https://prod.spline.design/1ZBS0L7KiQeDoSc8/scene.splinecode"
                // scene="https://prod.spline.design/6vwWmOUOEB53wTS6/scene.splinecode"

        className="w-full h-full"
      />
    </section>
  );
};

export default HeroSection;
