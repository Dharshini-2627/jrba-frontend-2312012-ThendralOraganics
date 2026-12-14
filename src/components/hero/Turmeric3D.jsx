import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Turmeric3D({
  position = [1.38, 0, -0.22],
  particleCount = 16,
}) {
  const dustRef = useRef(null);

  const dishGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.32, 0.0),
      new THREE.Vector2(0.46, 0.14),
      new THREE.Vector2(0.48, 0.22),
      new THREE.Vector2(0.43, 0.22),
      new THREE.Vector2(0.3, 0.06),
      new THREE.Vector2(0.0, 0.06),
    ];
    return new THREE.LatheGeometry(pts, 36);
  }, []);

  const rootCurveGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.22, 0.07, 0.0),
      new THREE.Vector3(-0.08, 0.1, 0.05),
      new THREE.Vector3(0.08, 0.09, -0.02),
      new THREE.Vector3(0.24, 0.08, 0.04),
    ]);
    return new THREE.TubeGeometry(curve, 20, 0.072, 12, false);
  }, []);

  const dustMotes = useMemo(() => {
    const motes = [];
    for (let i = 0; i < particleCount; i++) {
      const a = i * 2.1;
      const r = 0.06 + (i % 5) * 0.05;
      motes.push({
        pos: [Math.cos(a) * r, 0.28 + (i % 6) * 0.05, Math.sin(a) * r],
        phase: i * 0.55,
      });
    }
    return motes;
  }, [particleCount]);

  useFrame(({ clock }) => {
    if (!dustRef.current) return;
    const loopPhase = ((clock.getElapsedTime() % 9) / 9) * Math.PI * 2;
    dustRef.current.children.forEach((child, idx) => {
      const base = dustMotes[idx];
      child.position.y = base.pos[1] + Math.sin(loopPhase + base.phase) * 0.045;
      child.position.x = base.pos[0] + Math.cos(loopPhase + base.phase) * 0.02;
    });
  });

  return (
    <group position={position}>
      {/* Hammered brass pinch dish */}
      <mesh geometry={dishGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#C89B4B" roughness={0.34} metalness={0.68} />
      </mesh>

      {/* Golden turmeric powder mound */}
      <mesh position={[0, 0.14, 0]} scale={[1, 0.48, 1]} castShadow receiveShadow>
        <sphereGeometry args={[0.38, 28, 18]} />
        <meshStandardMaterial color="#E59A14" roughness={0.95} metalness={0.0} />
      </mesh>

      {/* Floating golden turmeric powder particles */}
      <group ref={dustRef}>
        {dustMotes.map((mote, idx) => (
          <mesh key={idx} position={mote.pos}>
            <sphereGeometry args={[0.016, 6, 6]} />
            <meshStandardMaterial color="#F2B429" roughness={0.85} />
          </mesh>
        ))}
      </group>

      {/* Irregular gnarled organic turmeric roots */}
      <group position={[-0.58, 0.02, 0.46]} rotation={[0, 0.55, 0]}>
        <mesh geometry={rootCurveGeo} castShadow receiveShadow>
          <meshStandardMaterial color="#A86820" roughness={0.84} />
        </mesh>
        <mesh position={[0.04, 0.08, 0.12]} rotation={[0.3, 0.4, 1.3]} castShadow>
          <capsuleGeometry args={[0.048, 0.16, 8, 12]} />
          <meshStandardMaterial color="#BA7424" roughness={0.82} />
        </mesh>
      </group>

      <group position={[-0.3, 0.08, 0.72]} rotation={[-0.08, 1.25, Math.PI / 2]}>
        <mesh castShadow receiveShadow>
          <capsuleGeometry args={[0.072, 0.32, 8, 16]} />
          <meshStandardMaterial color="#9E5E1A" roughness={0.86} />
        </mesh>
      </group>
    </group>
  );
}
