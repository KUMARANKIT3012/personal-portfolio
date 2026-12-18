import { useRef } from "react";
import { Stars, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

import skyScene from "../assets/3d/sky.glb";

// 3D Model from: https://sketchfab.com/3d-models/phoenix-bird-844ba0cf144a413ea92c779f18912042
export function Sky({ isRotating, isDark = false }) {
  const sky = useGLTF(skyScene);
  const skyRef = useRef();

  // Note: Animation names can be found on the Sketchfab website where the 3D model is hosted.
  // It ensures smooth animations by making the rotation frame rate-independent.
  // 'delta' represents the time in seconds since the last frame.
  useFrame((_, delta) => {
    if (isRotating && skyRef.current) {
      skyRef.current.rotation.y += 0.25 * delta; // Adjust the rotation speed as needed
    }
  });

  return (
    <group ref={skyRef}>
      {isDark ? (
        <Stars
          radius={120}
          depth={60}
          count={4500}
          factor={4}
          saturation={0.2}
          fade
          speed={0.8}
        />
      ) : (
        <primitive object={sky.scene} />
      )}
    </group>
  );
}
