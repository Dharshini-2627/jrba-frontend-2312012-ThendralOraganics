import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { getHeroTimelineState } from "./useHeroAnimation.js";

function createClayTexture() {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#B86643";
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle =
      i % 3 === 0 ? "rgba(80,38,20,0.16)" : "rgba(225,155,115,0.14)";
    ctx.fillRect((i * 29) % 128, (i * 53) % 128, 2, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

function WoodenScoop({ position, rotation, grainCount = 12 }) {
  const grains = useMemo(() => {
    const pts = [];
    for (let i = 0; i < grainCount; i++) {
      const a = i * 2.4;
      const r = 0.03 + (i % 4) * 0.018;
      pts.push([Math.cos(a) * r, 0.035, -0.14 + Math.sin(a) * r * 1.2]);
    }
    return pts;
  }, [grainCount]);

  return (
    <group position={position} rotation={rotation}>
      {/* Wooden handle */}
      <mesh position={[0, 0, 0.24]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.032, 0.04, 0.58, 14]} />
        <meshStandardMaterial color="#8B5A36" roughness={0.78} />
      </mesh>
      {/* Carved scoop cup */}
      <mesh position={[0, 0, -0.14]} scale={[1, 0.58, 1.35]} castShadow>
        <sphereGeometry args={[0.135, 18, 14]} />
        <meshStandardMaterial color="#9E6B43" roughness={0.74} />
      </mesh>
      {/* Millet grains resting inside the scoop */}
      {grains.map((p, idx) => (
        <mesh key={idx} position={p} castShadow>
          <sphereGeometry args={[0.022, 8, 8]} />
          <meshStandardMaterial color="#ECC052" roughness={0.68} />
        </mesh>
      ))}
    </group>
  );
}

export default function MilletBowl3D({ position = [-1.38, 0, 0.52] }) {
  const groupRef = useRef(null);
  const grainsRef = useRef(null);
  const { pointer } = useThree();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const clayTexture = useMemo(() => createClayTexture(), []);

  const bowlGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.46, 0.0),
      new THREE.Vector2(0.68, 0.16),
      new THREE.Vector2(0.86, 0.44),
      new THREE.Vector2(0.92, 0.68),
      new THREE.Vector2(0.96, 0.73),
      new THREE.Vector2(0.88, 0.74),
      new THREE.Vector2(0.82, 0.64),
      new THREE.Vector2(0.62, 0.24),
      new THREE.Vector2(0.4, 0.1),
      new THREE.Vector2(0.0, 0.1),
    ];
    return new THREE.LatheGeometry(pts, 44);
  }, []);

  const bowlGrains = useMemo(() => {
    const count = 110;
    const list = [];
    for (let i = 0; i < count; i++) {
      const angle = (i * 2.39996) % (Math.PI * 2);
      const radius = Math.sqrt((i + 0.5) / count) * 0.72;
      list.push({
        x: Math.cos(angle) * radius,
        y: 0.53 + (1 - radius) * 0.18,
        z: Math.sin(angle) * radius,
        scale: 0.75 + (i % 5) * 0.1,
        rot: i * 0.5,
      });
    }
    return list;
  }, []);

  useEffect(() => {
    if (!grainsRef.current) return;
    bowlGrains.forEach((g, idx) => {
      dummy.position.set(g.x, g.y, g.z);
      dummy.rotation.set(g.rot, g.rot * 0.7, 0);
      dummy.scale.set(g.scale, g.scale * 1.2, g.scale);
      dummy.updateMatrix();
      grainsRef.current.setMatrixAt(idx, dummy.matrix);
    });
    grainsRef.current.instanceMatrix.needsUpdate = true;
  }, [bowlGrains, dummy]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const { bowlHighlight } = getHeroTimelineState(clock.getElapsedTime());
    const targetRotY = pointer.x * 0.08 + bowlHighlight * 0.06;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.04
    );
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Traditional terracotta clay bowl */}
      <mesh geometry={bowlGeo} castShadow receiveShadow>
        <meshStandardMaterial
          map={clayTexture}
          bumpMap={clayTexture}
          bumpScale={0.015}
          color="#C47A55"
          roughness={0.86}
          metalness={0.02}
        />
      </mesh>

      {/* Millet mound */}
      <mesh position={[0, 0.43, 0]} scale={[1, 0.38, 1]} receiveShadow>
        <sphereGeometry args={[0.78, 32, 20]} />
        <meshStandardMaterial color="#DDA93B" roughness={0.9} />
      </mesh>

      {/* Individual millet grains inside the bowl */}
      <instancedMesh
        ref={grainsRef}
        args={[null, null, bowlGrains.length]}
        castShadow
      >
        <sphereGeometry args={[0.036, 10, 10]} />
        <meshStandardMaterial color="#F0C65A" roughness={0.65} metalness={0.04} />
      </instancedMesh>

      {/* Scoop 1: resting on clay bowl rim */}
      <WoodenScoop
        position={[0.62, 0.78, 0.22]}
        rotation={[0.15, -0.45, -0.42]}
        grainCount={10}
      />

      {/* Scoop 2: resting on the linen cloth beside the bowl */}
      <WoodenScoop
        position={[0.98, 0.09, 0.88]}
        rotation={[0.02, 0.65, 0.06]}
        grainCount={14}
      />
    </group>
  );
}
