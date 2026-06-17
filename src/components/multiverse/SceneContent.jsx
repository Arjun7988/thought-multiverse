import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Vector3 } from "three";
import DecisionCore from "./DecisionCore";
import UniverseNode from "./UniverseNode";
import ParticleField from "./ParticleField";

// Exported so MultiverseExplorer can reference for camera targeting
export const NODE_POSITIONS = [
  [ 3.8,  2.0, -0.4],
  [ 4.2, -1.5,  0.2],
  [ 0.4, -3.8, -0.2],
  [-4.0, -1.2,  0.3],
  [-3.5,  2.4, -0.1],
];

const NODE_COLORS = ["#6366f1", "#f59e0b", "#10b981", "#8b5cf6", "#ef4444"];

// Thin line from origin to node position
function ConnectionLine({ position, color, active }) {
  const points = useMemo(
    () => new Float32Array([0, 0, 0, position[0], position[1], position[2]]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [position[0], position[1], position[2]]
  );
  return (
    <line>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <lineBasicMaterial color={color} transparent opacity={active ? 0.40 : 0.09} />
    </line>
  );
}

// Smooth lerp camera — shifts toward selected node on selection
function CameraController({ selectedIndex }) {
  const { camera } = useThree();
  const lookRef = useRef(new Vector3(0, 0, 0));

  useFrame(({ clock }, delta) => {
    const dt  = Math.min(delta, 0.05);
    const t   = clock.getElapsedTime();
    const targetPos  = new Vector3();
    const targetLook = new Vector3();

    if (selectedIndex === null) {
      // Hub: gentle ambient drift
      targetPos.set(Math.sin(t * 0.09) * 0.45, 2 + Math.cos(t * 0.07) * 0.2, 11);
      targetLook.set(0, 0, 0);
    } else {
      const [nx, ny, nz] = NODE_POSITIONS[selectedIndex];
      // Shift toward node — stays in hub, just angles toward it
      targetPos.set(nx * 0.28, ny * 0.28 + 1.4, nz * 0.28 + 9.2);
      targetLook.set(nx * 0.55, ny * 0.55, nz * 0.55);
    }

    camera.position.lerp(targetPos, dt * 1.7);
    lookRef.current.lerp(targetLook, dt * 2.4);
    camera.lookAt(lookRef.current);
  });

  return null;
}

export default function SceneContent({
  personas,
  selectedIndex,
  onNodeClick,
  recommendedIndex,
}) {
  return (
    <>
      <color attach="background" args={["#00000c"]} />
      <fog attach="fog" color="#00000c" near={26} far={68} />
      <ambientLight intensity={0.04} />

      {/* Parallax star layers — two speeds for depth */}
      <Stars radius={80}  depth={40} count={3500} factor={3.5} saturation={0} fade speed={0.45} />
      <Stars radius={220} depth={65} count={1200} factor={6.5} saturation={0} fade speed={0.17} />

      {/* Floating particle cloud */}
      <ParticleField count={2800} />

      {/* Central decision point */}
      <DecisionCore />

      {/* Connection lines + universe nodes */}
      {personas.map((persona, i) => (
        <group key={i}>
          <ConnectionLine
            position={NODE_POSITIONS[i]}
            color={NODE_COLORS[i]}
            active={selectedIndex === i}
          />
          <UniverseNode
            index={i}
            basePosition={NODE_POSITIONS[i]}
            persona={persona}
            isSelected={selectedIndex === i}
            isRecommended={i === recommendedIndex}
            onClick={onNodeClick}
          />
        </group>
      ))}

      {/* Camera */}
      <CameraController selectedIndex={selectedIndex} />

      {/* Conservative bloom — premium, not excessive */}
      <EffectComposer>
        <Bloom
          luminanceThreshold={0.38}
          intensity={0.62}
          radius={0.40}
          mipmapBlur
        />
      </EffectComposer>
    </>
  );
}
