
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
      starRef.current.rotation.y += delta * 0.7;
      starRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <group ref={starRef}>
      <primitive object={scene} scale={1.5} />
    </group>
  );
}

export default function ChromeStar() {
  return (
    <div style={{ width: "100%", height: "300px" }}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 40 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <Environment preset="studio" />
          <ambientLight intensity={0.5} />
          <StarModel />
        </Suspense>
      </Canvas>
    </div>
  );
}
