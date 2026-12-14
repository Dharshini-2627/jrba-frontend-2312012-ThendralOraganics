import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export const HERO_LOOP_SECONDS = 10;

function smoothWindow(t, start, end) {
  if (t <= start) return 0;
  if (t >= end) return 1;
  const x = (t - start) / (end - start);
  return x * x * (3 - 2 * x);
}

function smoothPulse(t, start, end) {
  if (t <= start || t >= end) return 0;
  const x = (t - start) / (end - start);
  return Math.sin(x * Math.PI);
}

/**
 * 10-second seamless 5-scene cinematic 3D advertisement timeline:
 * - Scene 1 (0-2s): Macro focus on terracotta millet bowl + slow-motion falling grains
 * - Scene 2 (2-4s): Glass oil bottle rotation, reflections & golden oil pour
 * - Scene 3 (4-6s): Curry leaves breeze, turmeric roots, spices & wooden scoops
 * - Scene 4 (6-8s): South Indian millet snacks on ceramic plate
 * - Scene 5 (8-10s): Pull back to reveal complete organic pantry & seamless loop reset
 */
export function getHeroTimelineState(elapsedSeconds) {
  const t =
    ((elapsedSeconds % HERO_LOOP_SECONDS) + HERO_LOOP_SECONDS) %
    HERO_LOOP_SECONDS;

  // Scene weights (sum smoothly across the 10s loop)
  const s1 = smoothPulse(t, 0.0, 2.4);
  const s2 = smoothPulse(t, 1.8, 4.4);
  const s3 = smoothPulse(t, 3.8, 6.4);
  const s4 = smoothPulse(t, 5.8, 8.4);
  const s5 = smoothWindow(t, 7.8, 9.2) * (1 - smoothWindow(t, 9.2, 10.0));

  // Camera position transitions across all 5 scenes, returning to wide pantry at t=0 / t=10
  const basePos = { x: 0.0, y: 2.35, z: 5.6 };
  const baseLook = { x: 0.0, y: 0.72, z: 0.0 };

  const camX =
    basePos.x +
    s1 * -1.15 +
    s2 * 0.1 +
    s3 * 1.15 +
    s4 * -0.25 +
    s5 * 0.0;

  const camY =
    basePos.y +
    s1 * -0.55 +
    s2 * -0.35 +
    s3 * -0.6 +
    s4 * -0.5 +
    s5 * 0.35;

  const camZ =
    basePos.z +
    s1 * -1.45 +
    s2 * -1.35 +
    s3 * -1.4 +
    s4 * -1.3 +
    s5 * 0.75;

  const lookX =
    baseLook.x + s1 * -0.95 + s2 * 0.05 + s3 * 0.95 + s4 * -0.2;
  const lookY =
    baseLook.y + s1 * -0.22 + s2 * 0.12 + s3 * -0.32 + s4 * -0.36;
  const lookZ =
    baseLook.z + s1 * 0.45 + s2 * -0.2 + s3 * 0.2 + s4 * 1.05;

  // Scene 1: slow-motion falling grains
  const grainFallProgress = t >= 0.2 && t <= 2.3 ? (t - 0.2) / 2.1 : 0;

  // Scene 2: bottle tilt, rotation & oil pour pulse
  const oilPourPulse = smoothPulse(t, 2.1, 4.1);
  const bottleTwist = smoothPulse(t, 1.8, 9.5) * 0.48;

  // Scene 3: breeze & turmeric glow
  const breezeBoost = s3 * 0.6;

  return {
    loopTime: t,
    cameraPos: { x: camX, y: camY, z: camZ },
    lookAt: { x: lookX, y: lookY, z: lookZ },
    grainFallProgress,
    oilPourPulse,
    bottleTwist,
    breezeBoost,
    bowlHighlight: s1,
    sunBoost: (s1 + s2 + s5) * 0.2,
  };
}

export function useHeroCameraRig({ touchOffsetRef, scrollProgressRef }) {
  const { camera, pointer } = useThree();
  const desired = useRef(new THREE.Vector3(0, 2.35, 5.6));
  const lookTarget = useRef(new THREE.Vector3(0, 0.72, 0));

  useFrame(({ clock }) => {
    const state = getHeroTimelineState(clock.getElapsedTime());
    const touchX = touchOffsetRef?.current?.x || 0;
    const touchY = touchOffsetRef?.current?.y || 0;
    const scrollP = scrollProgressRef?.current || 0;

    const parallaxX = pointer.x * 0.35 + touchX * 0.45;
    const parallaxY = pointer.y * 0.18 + touchY * 0.22;

    desired.current.set(
      state.cameraPos.x + parallaxX,
      state.cameraPos.y + parallaxY + scrollP * 0.5,
      state.cameraPos.z + scrollP * 0.65
    );
    camera.position.lerp(desired.current, 0.05);

    lookTarget.current.set(
      state.lookAt.x + parallaxX * 0.2,
      state.lookAt.y - scrollP * 0.15,
      state.lookAt.z
    );
    camera.lookAt(lookTarget.current);
  });
}
