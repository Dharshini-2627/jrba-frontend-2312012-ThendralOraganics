import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getHeroTimelineState } from "./useHeroAnimation.js";

export default function MilletParticles({
  bowlPosition = [-1.38, 0, 0.52],
  count = 48,
}) {
  const meshRef = useRef(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const list = [];
    for (let i = 0; i < count; i++) {
      const angle = (i * 2.39996) % (Math.PI * 2);
      const radius = 0.12 + ((i * 17) % 100) / 170;
      const isFalling = i < Math.max(8, Math.floor(count * 0.25));
      list.push({
        x: bowlPosition[0] + Math.cos(angle) * radius,
        y: bowlPosition[1] + 0.76 + (i % 7) * 0.14,
        z: bowlPosition[2] + Math.sin(angle) * radius,
        phase: i * 0.42,
        speed: 0.75 + (i % 5) * 0.16,
        scale: 0.72 + (i % 4) * 0.12,
        isFalling,
      });
    }
    return list;
  }, [bowlPosition, count]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const elapsed = clock.getElapsedTime();
    const { loopTime, grainFallProgress } = getHeroTimelineState(elapsed);
    const loopPhase = (loopTime / 10) * Math.PI * 2;

    particles.forEach((p, idx) => {
      let yOffset = Math.sin(loopPhase + p.phase) * 0.045;
      let xOffset = Math.cos(loopPhase + p.phase) * 0.025;

      // 4-6s: a few grains gently fall naturally toward the bowl
      if (p.isFalling && grainFallProgress > 0) {
        const dropArc = Math.sin(grainFallProgress * Math.PI);
        yOffset -= dropArc * 0.42;
      }

      dummy.position.set(p.x + xOffset, p.y + yOffset, p.z);
      dummy.rotation.set(loopPhase + p.phase, loopPhase * 0.5, 0);
      dummy.scale.set(p.scale, p.scale * 1.25, p.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(idx, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]} castShadow>
      <sphereGeometry args={[0.028, 8, 8]} />
      <meshStandardMaterial color="#F2C964" roughness={0.6} metalness={0.05} />
    </instancedMesh>
  );
}
