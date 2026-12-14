import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import OilBottle3D from "./OilBottle3D.jsx";
import MilletBowl3D from "./MilletBowl3D.jsx";
import MilletParticles from "./MilletParticles.jsx";
import CurryLeaves3D from "./CurryLeaves3D.jsx";
import Turmeric3D from "./Turmeric3D.jsx";
import SnacksPlate3D from "./SnacksPlate3D.jsx";
import { getHeroTimelineState, useHeroCameraRig } from "./useHeroAnimation.js";

function createLinenTexture() {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#F4EFE3";
  ctx.fillRect(0, 0, 128, 128);

  ctx.strokeStyle = "rgba(155, 174, 138, 0.16)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 128; i += 4) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(128, i);
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(16, 16);
  return texture;
}

const TIER_BUDGET = {
  desktop: { millet: 48, turmeric: 16, shadows: true },
  tablet: { millet: 28, turmeric: 10, shadows: true },
  mobile: { millet: 14, turmeric: 6, shadows: false },
};

export default function OrganicScene({
  tier = "desktop",
  touchOffsetRef,
  scrollProgressRef,
}) {
  const sunLightRef = useRef(null);
  const linenTexture = useMemo(() => createLinenTexture(), []);
  const budget = TIER_BUDGET[tier] || TIER_BUDGET.desktop;

  useHeroCameraRig({ touchOffsetRef, scrollProgressRef });

  useFrame(({ clock }) => {
    if (!sunLightRef.current) return;
    const { sunBoost } = getHeroTimelineState(clock.getElapsedTime());
    sunLightRef.current.intensity = 1.85 + sunBoost;
  });

  return (
    <>
      <color attach="background" args={["#F8F6EF"]} />
      <fog attach="fog" args={["#F8F6EF", 8.5, 18]} />

      {/* Warm upper-left morning sunlight + sage/cream ambient fill */}
      <ambientLight intensity={0.55} color="#FFF9EC" />
      <hemisphereLight args={["#FFFDF8", "#9BAE8A", 0.65]} />
      <directionalLight
        ref={sunLightRef}
        position={[-4.5, 6.8, 4.2]}
        intensity={1.9}
        color="#FFF0D2"
        castShadow={budget.shadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[4, 3, -3]} intensity={0.45} color="#9BAE8A" />

      {/* Procedural studio reflections for realistic glass refraction */}
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#FFF7E6"
          scale={[6, 4, 1]}
          position={[-3.5, 4.2, 3]}
          target={[0, 1, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#E8EFE2"
          scale={[5, 3, 1]}
          position={[4, 2, 2]}
          target={[0, 1, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#FFE3B3"
          scale={3}
          position={[0, 5, -3]}
          target={[0, 1, 0]}
        />
      </Environment>

      {/* Multi-layered 3D organic harvest composition */}
      <group position={[0.45, -0.1, 0]}>
        <OilBottle3D position={[0, 0, -0.35]} />
        <MilletBowl3D position={[-1.38, 0, 0.52]} />
        <MilletParticles
          bowlPosition={[-1.38, 0, 0.52]}
          count={budget.millet}
        />
        <Turmeric3D
          position={[1.38, 0, -0.22]}
          particleCount={budget.turmeric}
        />
        <CurryLeaves3D position={[1.05, 0.04, 0.82]} />
        <SnacksPlate3D position={[-0.25, 0, 1.32]} />

        {/* Natural beige linen fabric surface */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.01, 0]}
          receiveShadow={budget.shadows}
        >
          <planeGeometry args={[26, 26]} />
          <meshStandardMaterial
            map={linenTexture}
            bumpMap={linenTexture}
            bumpScale={0.006}
            color="#F4EFE3"
            roughness={0.94}
            metalness={0.0}
          />
        </mesh>

        {budget.shadows && (
          <ContactShadows
            position={[0, 0.002, 0]}
            opacity={0.34}
            scale={9}
            blur={2.2}
            far={3.5}
            color="#244B36"
          />
        )}
      </group>
    </>
  );
}
