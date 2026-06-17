import { useRef, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Html } from "@react-three/drei";
import { MathUtils } from "three";

export default function UniverseOrb({ index, position, color, persona, isSelected, isFlying, onClick }) {
  const matRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const lightRef = useRef();
  const hovered = useRef(false);

  useFrame((_, delta) => {
    // Lerp emissive intensity
    if (matRef.current) {
      const target = isSelected ? 2.0 : hovered.current ? 1.0 : 0.45;
      matRef.current.emissiveIntensity = MathUtils.lerp(
        matRef.current.emissiveIntensity,
        target,
        delta * 5
      );
    }

    // Rotate rings at different speeds for organic feel
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * (isSelected ? 0.8 : 0.35);
    if (ring2Ref.current) ring2Ref.current.rotation.x += delta * (isSelected ? 0.5 : 0.2);

    // Lerp point light intensity
    if (lightRef.current) {
      const targetIntensity = isSelected ? 4.0 : hovered.current ? 2.0 : 0.8;
      lightRef.current.intensity = MathUtils.lerp(lightRef.current.intensity, targetIntensity, delta * 5);
    }
  });

  const handlePointerEnter = useCallback((e) => {
    e.stopPropagation();
    hovered.current = true;
    document.body.style.cursor = "pointer";
  }, []);

  const handlePointerLeave = useCallback((e) => {
    e.stopPropagation();
    hovered.current = false;
    document.body.style.cursor = "auto";
  }, []);

  const handleClick = useCallback((e) => {
    e.stopPropagation();
    if (!isFlying) onClick();
  }, [isFlying, onClick]);

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.5} position={position}>
      {/* Local glow light — picked up by bloom */}
      <pointLight ref={lightRef} color={color} intensity={0.8} distance={5} decay={2} />

      {/* Clickable main sphere */}
      <mesh
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
      >
        <sphereGeometry args={[0.65, 64, 64]} />
        <MeshDistortMaterial
          ref={matRef}
          color={color}
          emissive={color}
          emissiveIntensity={0.45}
          distort={0.38}
          speed={2.2}
          roughness={0.08}
          metalness={0.15}
        />
      </mesh>

      {/* Outer ring — rotates on Z */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[1.05, 0.022, 8, 80]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.7}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Inner ring — rotates on X at different speed */}
      <mesh ref={ring2Ref} rotation={[0.5, Math.PI / 3.5, 0.3]}>
        <torusGeometry args={[0.88, 0.014, 8, 80]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* HTML label — hidden when selected to avoid giant text close-up */}
      {!isSelected && (
        <Html
          center
          distanceFactor={9}
          position={[0, -1.05, 0]}
          style={{ pointerEvents: "none", userSelect: "none" }}
        >
          <div
            style={{
              color,
              fontSize: "10px",
              fontWeight: 700,
              fontFamily: "Inter, system-ui, sans-serif",
              textAlign: "center",
              whiteSpace: "nowrap",
              textShadow: `0 0 16px ${color}`,
              letterSpacing: "0.07em",
              textTransform: "uppercase",
              opacity: isFlying ? 0 : 1,
              transition: "opacity 0.3s ease",
            }}
          >
            {persona.universe}
          </div>
          <div
            style={{
              color: "#6b7280",
              fontSize: "8px",
              textAlign: "center",
              marginTop: 3,
              fontFamily: "Inter, system-ui, sans-serif",
            }}
          >
            {persona.probability}% likely
          </div>
        </Html>
      )}
    </Float>
  );
}
