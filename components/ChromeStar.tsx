
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function StarModel() {
  const starRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/graphics/chrome-star.glb");

  useFrame((_, delta) => {
    if (starRef.current) {
      starRef.current.rotation.y += delta * 0.8;
    }
  });

  return (
    <group ref={starRef}>
      <primitive object={scene} scale={1.3} />
    </group>
  );
}

export default function ChromeStar() {
  return (
    <div style={{ width: "1000%", height: "4000px" }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 30 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <Environment preset="studio" />
          <ambientLight intensity={20} />
          <StarModel />
        </Suspense>
      </Canvas>
    </div>
  );
}
