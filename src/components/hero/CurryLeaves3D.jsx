import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createLeafGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.11, 0.08, 0.14, 0.26, 0.02, 0.42);
  shape.bezierCurveTo(-0.12, 0.28, -0.11, 0.09, 0, 0);
  return new THREE.ShapeGeometry(shape, 14);
}

export default function CurryLeaves3D({ position = [1.05, 0.04, 0.82] }) {
  const stemRef = useRef(null);
  const leafRefs = useRef([]);

  const { stemGeo, leafGeo, leafPlacements } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.35, 0.02, 0.2),
      new THREE.Vector3(-0.08, 0.08, 0.06),
      new THREE.Vector3(0.22, 0.12, -0.1),
      new THREE.Vector3(0.48, 0.1, -0.26),
    ]);

    const placements = [
      { pos: [-0.14, 0.07, 0.08], rot: [-1.2, 0.3, 0.9], speed: 1.0, phase: 0.1 },
      { pos: [-0.08, 0.08, 0.04], rot: [-1.1, -0.3, -0.85], speed: 1.3, phase: 0.8 },
      { pos: [0.06, 0.1, -0.02], rot: [-1.15, 0.25, 0.85], speed: 1.15, phase: 1.6 },
      { pos: [0.12, 0.11, -0.06], rot: [-1.05, -0.25, -0.82], speed: 1.4, phase: 2.3 },
      { pos: [0.26, 0.12, -0.14], rot: [-1.1, 0.2, 0.78], speed: 1.2, phase: 3.1 },
      { pos: [0.34, 0.11, -0.18], rot: [-1.05, -0.2, -0.75], speed: 1.35, phase: 3.8 },
      { pos: [0.48, 0.1, -0.26], rot: [-1.15, 0.1, 0.1], speed: 1.1, phase: 4.5 },
    ];

    return {
      stemGeo: new THREE.TubeGeometry(curve, 24, 0.014, 8, false),
      leafGeo: createLeafGeometry(),
      leafPlacements: placements,
    };
  }, []);

  useFrame(({ clock }) => {
    const loopPhase = ((clock.getElapsedTime() % 10) / 10) * Math.PI * 2;
    if (stemRef.current) {
      stemRef.current.rotation.z = Math.sin(loopPhase) * 0.035;
    }
    leafRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cfg = leafPlacements[idx];
      mesh.rotation.z = cfg.rot[2] + Math.sin(loopPhase * Math.round(cfg.speed) + cfg.phase) * 0.07;
      mesh.rotation.x = cfg.rot[0] + Math.cos(loopPhase + cfg.phase) * 0.04;
    });
  });

  return (
    <group ref={stemRef} position={position}>
      <mesh geometry={stemGeo} castShadow>
        <meshStandardMaterial color="#3A6332" roughness={0.7} />
      </mesh>
      {leafPlacements.map((leaf, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            leafRefs.current[idx] = el;
          }}
          geometry={leafGeo}
          position={leaf.pos}
          rotation={leaf.rot}
          castShadow
        >
          <meshStandardMaterial
            color={idx % 2 === 0 ? "#244B36" : "#356B41"}
            roughness={0.38}
            metalness={0.05}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}
