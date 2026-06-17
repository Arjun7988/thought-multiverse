import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";

export default function DecisionCore() {
  const icoRef   = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const scanRef  = useRef();

  useFrame((_, delta) => {
    if (icoRef.current) {
      icoRef.current.rotation.y += delta * 0.17;
      icoRef.current.rotation.x += delta * 0.07;
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.44;
    if (ring2Ref.current) ring2Ref.current.rotation.x += delta * -0.30;
    if (scanRef.current)  scanRef.current.rotation.z  += delta * 0.10;
  });

  return (
    <group>
      {/* Core light — restrained so it doesn't wash everything */}
      <pointLight color="#00aaff" intensity={1.5} distance={6} decay={2} />

      {/* Inner nucleus — very bright, catches bloom */}
      <mesh>
        <sphereGeometry args={[0.17, 16, 16]} />
        <meshBasicMaterial color="#d4f2ff" />
      </mesh>

      {/* Mid glow sphere */}
      <mesh>
        <sphereGeometry args={[0.33, 16, 16]} />
        <meshStandardMaterial
          color="#001528"
          emissive="#0066cc"
          emissiveIntensity={2.4}
          transparent
          opacity={0.28}
          depthWrite={false}
        />
      </mesh>

      {/* Rotating wireframe icosahedron */}
      <mesh ref={icoRef}>
        <icosahedronGeometry args={[0.54, 1]} />
        <meshStandardMaterial
          color="#001222"
          emissive="#004488"
          emissiveIntensity={2.2}
          wireframe
          transparent
          opacity={0.62}
        />
      </mesh>

      {/* Ring 1 — equatorial */}
      <mesh ref={ring1Ref} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.80, 0.007, 4, 96]} />
        <meshBasicMaterial color="#00aaff" transparent opacity={0.52} />
      </mesh>

      {/* Ring 2 — tilted */}
      <mesh ref={ring2Ref} rotation={[0.38, 0, 0]}>
        <torusGeometry args={[0.88, 0.005, 4, 96]} />
        <meshBasicMaterial color="#0077cc" transparent opacity={0.36} />
      </mesh>

      {/* Wide slow scanning ring */}
      <mesh ref={scanRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.20, 0.003, 4, 128]} />
        <meshBasicMaterial color="#003366" transparent opacity={0.20} />
      </mesh>

      <Html center position={[0, -1.02, 0]} style={{ pointerEvents: "none" }}>
        <div style={{
          textAlign: "center",
          color: "#0e3a5c",
          fontSize: 7,
          fontFamily: "Inter, system-ui, sans-serif",
          letterSpacing: "0.24em",
          textTransform: "uppercase",
          fontWeight: 700,
          whiteSpace: "nowrap",
        }}>
          Decision Core
        </div>
      </Html>
    </group>
  );
}
