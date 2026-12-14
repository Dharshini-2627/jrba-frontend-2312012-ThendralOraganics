import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export default function SnacksPlate3D({ position = [-0.25, 0, 1.32] }) {
  const plateRef = useRef(null);
  const { pointer } = useThree();

  const plateGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.55, 0.0),
      new THREE.Vector2(0.76, 0.05),
      new THREE.Vector2(0.84, 0.12),
      new THREE.Vector2(0.82, 0.14),
      new THREE.Vector2(0.72, 0.08),
      new THREE.Vector2(0.5, 0.04),
      new THREE.Vector2(0.0, 0.04),
    ];
    return new THREE.LatheGeometry(pts, 44);
  }, []);

  const murukkuGeo = useMemo(() => {
    const points = [];
    const turns = 2.6;
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const angle = frac * turns * Math.PI * 2;
      const radius = 0.03 + frac * 0.14;
      points.push(
        new THREE.Vector3(Math.cos(angle) * radius, 0.025, Math.sin(angle) * radius)
      );
    }
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, 64, 0.022, 8, false);
  }, []);

  useFrame(() => {
    if (!plateRef.current) return;
    plateRef.current.rotation.y = THREE.MathUtils.lerp(
      plateRef.current.rotation.y,
      pointer.x * 0.06,
      0.04
    );
  });

  return (
    <group ref={plateRef} position={position}>
      {/* Handcrafted warm cream speckled ceramic plate */}
      <mesh geometry={plateGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#EFECE3" roughness={0.42} metalness={0.04} />
      </mesh>

      {/* Crispy Ragi Murukku spirals */}
      <mesh
        geometry={murukkuGeo}
        position={[-0.24, 0.045, -0.1]}
        rotation={[0.04, 0.4, 0]}
        castShadow
      >
        <meshStandardMaterial color="#7B482B" roughness={0.78} />
      </mesh>
      <mesh
        geometry={murukkuGeo}
        position={[-0.18, 0.085, 0.14]}
        rotation={[-0.06, 1.2, 0.05]}
        castShadow
      >
        <meshStandardMaterial color="#875030" roughness={0.76} />
      </mesh>

      {/* Golden Millet Jaggery Laddus */}
      <mesh position={[0.24, 0.14, -0.08]} castShadow>
        <sphereGeometry args={[0.11, 20, 16]} />
        <meshStandardMaterial color="#B5752B" roughness={0.84} />
      </mesh>
      <mesh position={[0.28, 0.14, 0.17]} castShadow>
        <sphereGeometry args={[0.105, 20, 16]} />
        <meshStandardMaterial color="#C07E30" roughness={0.82} />
      </mesh>
      <mesh position={[0.06, 0.135, 0.06]} castShadow>
        <sphereGeometry args={[0.1, 20, 16]} />
        <meshStandardMaterial color="#AD6D26" roughness={0.85} />
      </mesh>
    </group>
  );
}
