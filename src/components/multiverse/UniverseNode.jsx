import { useRef, useCallback, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";

const NODE_COLORS = ["#6366f1", "#f59e0b", "#10b981", "#8b5cf6", "#ef4444"];

export default function UniverseNode({
  index,
  basePosition,
  persona,
  isSelected,
  isRecommended,
  onClick,
}) {
  const groupRef = useRef();
  const ringRef  = useRef();
  const [hovered, setHovered] = useState(false);

  const color = NODE_COLORS[index % NODE_COLORS.length];
  const [bx, by, bz] = basePosition;

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const period = 4.2 + index * 0.85;

    if (groupRef.current) {
      // Slow organic bob — creates depth parallax
      groupRef.current.position.y = by + Math.sin(t / period) * 0.13;
      groupRef.current.position.z = bz + Math.cos(t / (period * 1.28)) * 0.07;

      const target = isSelected ? 1.32 : hovered ? 1.14 : 1.0;
      const s = groupRef.current.scale.x;
      groupRef.current.scale.setScalar(s + (target - s) * Math.min(delta * 5, 1));
    }
    if (ringRef.current) ringRef.current.rotation.z += delta * 0.55;
  });

  const onEnter = useCallback((e) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
  }, []);

  const onLeave = useCallback((e) => {
    e.stopPropagation();
    setHovered(false);
    document.body.style.cursor = "auto";
  }, []);

  const handleClick = useCallback((e) => {
    e.stopPropagation();
    onClick(index);
  }, [index, onClick]);

  const glow    = isSelected ? 4.0 : hovered ? 2.6 : 1.3;
  const ringOp  = isSelected ? 0.85 : hovered ? 0.62 : 0.38;

  return (
    <group ref={groupRef} position={[bx, by, bz]}>
      <pointLight color={color} intensity={isSelected ? 1.8 : 0.5} distance={3} decay={2} />

      {/* Main glow sphere — clickable */}
      <mesh onPointerEnter={onEnter} onPointerLeave={onLeave} onClick={handleClick}>
        <sphereGeometry args={[0.28, 24, 24]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={glow}
          transparent
          opacity={0.82}
        />
      </mesh>

      {/* Bright inner nucleus */}
      <mesh>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={isSelected ? 1.0 : 0.72} />
      </mesh>

      {/* Spinning orbit ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.44, 0.007, 4, 80]} />
        <meshBasicMaterial color={color} transparent opacity={ringOp} />
      </mesh>

      {/* Static halo ring */}
      <mesh rotation={[Math.PI / 2.5, 0.22, 0]}>
        <torusGeometry args={[0.55, 0.004, 4, 80]} />
        <meshBasicMaterial color={color} transparent opacity={ringOp * 0.32} />
      </mesh>

      {/* Labels — always readable */}
      <Html
        center
        distanceFactor={9}
        position={[0, -0.70, 0]}
        style={{ pointerEvents: "none", textAlign: "center", userSelect: "none" }}
      >
        <div style={{ whiteSpace: "nowrap", textAlign: "center" }}>
          {isRecommended && (
            <div style={{
              color: "#10b981",
              fontSize: 6.5,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 700,
              fontFamily: "Inter, system-ui, sans-serif",
              marginBottom: 3,
            }}>
              ★ Recommended
            </div>
          )}
          <div style={{
            color: isSelected ? "#ffffff" : "#8aa8c2",
            fontSize: 9.5,
            fontWeight: 700,
            letterSpacing: "0.04em",
            fontFamily: "Inter, system-ui, sans-serif",
            marginBottom: 2,
            textShadow: `0 0 12px ${color}66`,
            maxWidth: 120,
          }}>
            {persona.universe}
          </div>
          <div style={{
            color: color,
            fontSize: 12,
            fontWeight: 800,
            fontFamily: "Inter, system-ui, sans-serif",
            textShadow: `0 0 8px ${color}55`,
          }}>
            {persona.probability}%
          </div>
          {(hovered || isSelected) && (
            <div style={{
              color: "#2a4a60",
              fontSize: 7.5,
              fontFamily: "Inter, system-ui, sans-serif",
              marginTop: 3,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}>
              {persona.role}
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}
