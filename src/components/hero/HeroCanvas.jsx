import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import OrganicScene from "./OrganicScene.jsx";

const DPR_BY_TIER = {
  desktop: [1, 1.75],
  tablet: [1, 1.35],
  mobile: [1, 1.1],
};

export default function HeroCanvas({
  tier = "desktop",
  touchOffsetRef,
  scrollProgressRef,
}) {
  return (
    <Canvas
      shadows={tier !== "mobile"}
      dpr={DPR_BY_TIER[tier] || [1, 1.5]}
      camera={{ position: [0, 2.35, 5.4], fov: 38, near: 0.1, far: 40 }}
      gl={{
        antialias: tier !== "mobile",
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.04,
      }}
      aria-label="Interactive 3D scene of wood-pressed oil glass bottle, terracotta bowl of millets, wooden scoops, curry leaves, and turmeric on natural linen"
    >
      <OrganicScene
        tier={tier}
        touchOffsetRef={touchOffsetRef}
        scrollProgressRef={scrollProgressRef}
      />
    </Canvas>
  );
}
