"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { useRef } from "react";

function SpinningTorus() {
  const ref = useRef();
  // place this PNG in /public/matcaps/3E3E3E_AEAEAE_848484_777777.png
  const matcap = useTexture("/matcaps/3E3E3E_AEAEAE_848484_777777.png");

  useFrame((_, delta) => {
    ref.current.rotation.x += delta * 0.25;
    ref.current.rotation.y += delta * 0.35;
  });

  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[1, 0.35, 160, 24]} />
      <meshMatcapMaterial matcap={matcap} />
    </mesh>
  );
}

export default function Scene() {
  return (
    <div className="w-full h-[52vh] bg-neutral-900">
      <Canvas
        camera={{ position: [3, 2.5, 3.5], fov: 42 }}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
        onCreated={({ gl }) => gl.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <SpinningTorus />
        <OrbitControls enableDamping enablePan={false} />
      </Canvas>
    </div>
  );
}
