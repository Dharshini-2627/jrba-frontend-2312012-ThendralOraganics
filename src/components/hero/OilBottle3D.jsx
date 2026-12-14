import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { getHeroTimelineState } from "./useHeroAnimation.js";

function createCorkTexture() {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#B8865C";
  ctx.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = i % 2 === 0 ? "rgba(92,58,33,0.22)" : "rgba(225,190,150,0.2)";
    ctx.fillRect((i * 19) % 64, (i * 37) % 64, 3, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export default function OilBottle3D({ position = [0, 0, -0.35] }) {
  const groupRef = useRef(null);
  const pourStreamRef = useRef(null);
  const { pointer } = useThree();

  const corkTexture = useMemo(() => createCorkTexture(), []);

  const { glassGeo, liquidGeo, pourGeo } = useMemo(() => {
    const outerPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.52, 0.0),
      new THREE.Vector2(0.57, 0.09),
      new THREE.Vector2(0.57, 1.38),
      new THREE.Vector2(0.52, 1.62),
      new THREE.Vector2(0.24, 1.92),
      new THREE.Vector2(0.22, 2.42),
      new THREE.Vector2(0.26, 2.48),
      new THREE.Vector2(0.26, 2.56),
      new THREE.Vector2(0.19, 2.56),
      new THREE.Vector2(0.19, 1.92),
    ];

    const innerPoints = [
      new THREE.Vector2(0.0, 0.08),
      new THREE.Vector2(0.49, 0.08),
      new THREE.Vector2(0.51, 0.14),
      new THREE.Vector2(0.51, 1.34),
      new THREE.Vector2(0.46, 1.5),
      new THREE.Vector2(0.0, 1.5),
    ];

    const pourCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 2.52, 0.0),
      new THREE.Vector3(0.32, 2.15, 0.18),
      new THREE.Vector3(0.58, 1.25, 0.36),
      new THREE.Vector3(0.72, 0.22, 0.48),
    ]);

    return {
      glassGeo: new THREE.LatheGeometry(outerPoints, 48),
      liquidGeo: new THREE.LatheGeometry(innerPoints, 40),
      pourGeo: new THREE.TubeGeometry(pourCurve, 24, 0.028, 10, false),
    };
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const elapsed = clock.getElapsedTime();
    const { bottleTwist, oilPourPulse, loopTime } = getHeroTimelineState(elapsed);

    // Seamless 10s floating + subtle cursor-responsive rotation & Scene 2 pour tilt
    const phase = (loopTime / 10) * Math.PI * 2;
    const targetRotY = bottleTwist + pointer.x * 0.22;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.06
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      -oilPourPulse * 0.16,
      0.08
    );
    groupRef.current.position.y = position[1] + Math.sin(phase) * 0.032;

    if (pourStreamRef.current) {
      pourStreamRef.current.visible = oilPourPulse > 0.08;
      pourStreamRef.current.scale.setScalar(0.4 + oilPourPulse * 0.6);
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Golden wood-pressed oil inside */}
      <mesh geometry={liquidGeo} castShadow>
        <meshPhysicalMaterial
          color="#D98B24"
          roughness={0.12}
          metalness={0.0}
          transmission={0.48}
          thickness={0.75}
          ior={1.47}
          attenuationColor="#B65E09"
          attenuationDistance={0.9}
        />
      </mesh>

      {/* Transparent glass bottle with realistic refraction */}
      <mesh geometry={glassGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#FFFDF8"
          roughness={0.04}
          metalness={0.0}
          transmission={0.94}
          thickness={0.4}
          ior={1.52}
          reflectivity={0.92}
          clearcoat={1}
          clearcoatRoughness={0.04}
        />
      </mesh>

      {/* Forest-green label */}
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.578, 0.578, 0.56, 48, 1, true]} />
        <meshStandardMaterial color="#244B36" roughness={0.72} metalness={0.05} />
      </mesh>

      {/* Warm cream & terracotta label accents */}
      <mesh position={[0, 1.05, 0]}>
        <cylinderGeometry args={[0.58, 0.58, 0.04, 48, 1, true]} />
        <meshStandardMaterial color="#F8F6EF" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.58, 0.58, 0.03, 48, 1, true]} />
        <meshStandardMaterial color="#C47A55" roughness={0.65} />
      </mesh>

      {/* Natural cork stopper */}
      <mesh position={[0, 2.62, 0]} castShadow>
        <cylinderGeometry args={[0.21, 0.17, 0.34, 32]} />
        <meshStandardMaterial
          map={corkTexture}
          color="#B8865C"
          roughness={0.92}
          metalness={0.02}
        />
      </mesh>

      {/* Scene 2 golden oil pour stream & tasting cup */}
      <mesh ref={pourStreamRef} geometry={pourGeo} visible={false}>
        <meshPhysicalMaterial
          color="#E29A2E"
          roughness={0.08}
          transmission={0.6}
          ior={1.47}
          thickness={0.3}
        />
      </mesh>
      <mesh position={[0.74, 0.12, 0.48]} castShadow receiveShadow>
        <cylinderGeometry args={[0.22, 0.14, 0.24, 24]} />
        <meshStandardMaterial color="#B86643" roughness={0.85} />
      </mesh>
    </group>
  );
}
