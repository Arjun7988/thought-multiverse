import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";

const PLANET_THEMES = [
  { surface: "#0d1a6e", emissive: "#1a2aaa", atmo: "#6366f1", cloud: "#c8ceff" },
  { surface: "#5c2e00", emissive: "#8b4400", atmo: "#f59e0b", cloud: "#ffe8b0" },
  { surface: "#003322", emissive: "#005533", atmo: "#10b981", cloud: "#b0ffe0" },
  { surface: "#1a0a4a", emissive: "#2d1580", atmo: "#8b5cf6", cloud: "#d8b4fe" },
  { surface: "#3a0000", emissive: "#660000", atmo: "#ef4444", cloud: "#ffc0c0" },
];

export default function Planet({ index, visible }) {
  const planetRef = useRef();
  const cloudRef  = useRef();
  const atmoRef   = useRef();

  const theme = PLANET_THEMES[index % PLANET_THEMES.length];
  // Each universe's planet sits at x = index * 300, y = 0, z = 0
  const px = index * 300;

  useFrame((_, delta) => {
    if (planetRef.current) planetRef.current.rotation.y += delta * 0.06;
    if (cloudRef.current)  cloudRef.current.rotation.y  += delta * 0.09;
    if (cloudRef.current)  cloudRef.current.rotation.x  += delta * 0.02;
    // Atmosphere breathe
    if (atmoRef.current) {
      const s = 1.06 + 0.004 * Math.sin(Date.now() * 0.001);
      atmoRef.current.scale.setScalar(s);
    }
  });

  if (!visible) return null;

  return (
    <group position={[px, 0, 0]}>
      {/* Distant star / sun for this universe */}
      <pointLight color={theme.atmo} intensity={3.0} distance={40} decay={1.5} position={[8, 5, -15]} />
      <pointLight color="#ffffff"  intensity={1.0} distance={20} decay={2}   position={[8, 5, -15]} />

      {/* Planet body */}
      <mesh ref={planetRef}>
        <sphereGeometry args={[1.8, 64, 64]} />
        <meshStandardMaterial
          color={theme.surface}
          emissive={theme.emissive}
          emissiveIntensity={0.18}
          roughness={0.85}
          metalness={0.1}
        />
      </mesh>

      {/* Cloud layer */}
      <mesh ref={cloudRef} scale={[1.04, 1.04, 1.04]}>
        <sphereGeometry args={[1.8, 48, 48]} />
        <meshStandardMaterial
          color={theme.cloud}
          transparent
          opacity={0.28}
          roughness={1}
          metalness={0}
        />
      </mesh>

      {/* Atmosphere glow */}
      <mesh ref={atmoRef} scale={[1.06, 1.06, 1.06]}>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshStandardMaterial
          color={theme.atmo}
          emissive={theme.atmo}
          emissiveIntensity={0.6}
          transparent
          opacity={0.12}
          side={2}      /* THREE.BackSide = 1, DoubleSide = 2 */
          depthWrite={false}
        />
      </mesh>

      {/* Outer atmospheric haze */}
      <mesh scale={[1.14, 1.14, 1.14]}>
        <sphereGeometry args={[1.8, 24, 24]} />
        <meshStandardMaterial
          color={theme.atmo}
          emissive={theme.atmo}
          emissiveIntensity={0.25}
          transparent
          opacity={0.045}
          side={2}
          depthWrite={false}
        />
      </mesh>

      {/* Orbital ring (decorative) */}
      <mesh rotation={[Math.PI / 2.5, 0.3, 0.2]}>
        <torusGeometry args={[2.8, 0.018, 8, 128]} />
        <meshStandardMaterial
          color={theme.atmo}
          emissive={theme.atmo}
          emissiveIntensity={0.9}
          transparent
          opacity={0.55}
        />
      </mesh>
    </group>
  );
}
