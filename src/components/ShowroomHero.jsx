"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { Suspense } from "react";

function ShowroomModel(props) {
  const glb = useGLTF("/showroom.glb"); // put your GLB in /public
  return <primitive object={glb.scene} {...props} />;
}

useGLTF.preload("/showroom.glb");

export default function ShowroomHero() {
  return (
    <section className="relative h-[100svh] w-full overflow-hidden">
      {/* Overlay UI */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div className="text-center text-white drop-shadow-lg">
          <h1 className="mb-3 text-4xl md:text-6xl font-bold">Welcome</h1>
          <p className="mx-auto max-w-xl text-lg md:text-2xl opacity-90">
            Drag to look around • Scroll to zoom
          </p>
        </div>
      </div>

      {/* WebGL canvas */}
      <Canvas
        className="absolute inset-0"
        camera={{ position: [0, 1.6, 4], fov: 55, near: 0.1, far: 100 }}
        dpr={[1, 2]}
      >
        <color attach="background" args={["#0e0f12"]} />
        <Suspense fallback={null}>
          <Environment files="/hdri.hdr" background={false} />
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={1} />

          <ShowroomModel position={[0, 0, 0]} />

          <OrbitControls
            enableDamping
            dampingFactor={0.08}
            minDistance={1.2}
            maxDistance={10}
            maxPolarAngle={Math.PI * 0.495}
          />
        </Suspense>
      </Canvas>
    </section>
  );
}
