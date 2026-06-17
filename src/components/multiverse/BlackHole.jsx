import { useRef, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { MathUtils, DoubleSide } from "three";

const DISK_VERT = /* glsl */`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const DISK_FRAG = /* glsl */`
  varying vec2 vUv;
  uniform float uTime;
  uniform vec3  uInnerColor;
  uniform vec3  uOuterColor;

  void main() {
    float r = vUv.x;                          // 0 = inner edge, 1 = outer edge

    // Keplerian rotation: inner faster
    float speed  = (1.0 - r * 0.65) * 0.4;
    float swirl  = sin(vUv.y * 6.2831 * 3.0 + uTime * speed * 5.0) * 0.06;

    // Color gradient inner white-hot → amber → deep orange
    vec3 c;
    if (r < 0.25) {
      c = mix(vec3(1.0, 0.97, 0.88), uInnerColor, r / 0.25);
    } else {
      c = mix(uInnerColor, uOuterColor, (r - 0.25) / 0.75);
    }
    c *= (2.2 + swirl);                       // brightness boost for bloom

    // Fade inner & outer edges
    float alpha = smoothstep(0.0, 0.06, r) * smoothstep(1.0, 0.82, r);
    // Subtle disk thickness variation
    float thick = 1.0 + 0.25 * sin(vUv.y * 6.2831 * 8.0 + uTime * 0.8);
    alpha *= thick * 0.88;

    gl_FragColor = vec4(c, alpha);
  }
`;

// Per-universe disk color palettes
const DISK_PALETTES = [
  { inner: [1.0, 0.62, 0.12], outer: [0.7, 0.18, 0.0] },  // indigo BH  → warm orange
  { inner: [1.0, 0.82, 0.2],  outer: [0.8, 0.35, 0.0] },  // amber BH   → gold
  { inner: [0.4, 1.0, 0.55],  outer: [0.0, 0.5, 0.25] },  // emerald BH → green fire
  { inner: [0.8, 0.5, 1.0],   outer: [0.35, 0.0, 0.7] },  // purple BH  → violet
  { inner: [1.0, 0.35, 0.2],  outer: [0.6, 0.0, 0.0] },   // red BH     → crimson
];

export default function BlackHole({ index, position, persona, isApproaching, onClick }) {
  const diskRef      = useRef();
  const ghostDiskRef = useRef();
  const jetTopRef    = useRef();
  const jetBotRef    = useRef();
  const lightRef     = useRef();
  const hovered      = useRef(false);

  const pal = DISK_PALETTES[index % DISK_PALETTES.length];
  const diskUniforms = useRef({
    uTime:       { value: 0 },
    uInnerColor: { value: pal.inner },
    uOuterColor: { value: pal.outer },
  });

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();

    // Update shader time
    if (diskRef.current?.material?.uniforms) {
      diskRef.current.material.uniforms.uTime.value = t;
    }
    if (ghostDiskRef.current?.material?.uniforms) {
      ghostDiskRef.current.material.uniforms.uTime.value = t;
    }

    // Rotate ghost disk (simulates relativistic frame-dragging)
    if (ghostDiskRef.current) {
      ghostDiskRef.current.rotation.z += delta * 0.12;
    }

    // Pulse jets
    const jetPulse = 0.8 + 0.35 * Math.sin(t * 3.5);
    if (jetTopRef.current) jetTopRef.current.material.emissiveIntensity = jetPulse;
    if (jetBotRef.current) jetBotRef.current.material.emissiveIntensity = jetPulse;

    // Hover light intensity
    if (lightRef.current) {
      const target = isApproaching ? 6 : hovered.current ? 3 : 1.2;
      lightRef.current.intensity = MathUtils.lerp(lightRef.current.intensity, target, delta * 4);
    }
  });

  const onEnter = useCallback((e) => {
    e.stopPropagation();
    hovered.current = true;
    document.body.style.cursor = "pointer";
  }, []);
  const onLeave = useCallback((e) => {
    e.stopPropagation();
    hovered.current = false;
    document.body.style.cursor = "auto";
  }, []);
  const onClickMesh = useCallback((e) => {
    e.stopPropagation();
    onClick();
  }, [onClick]);

  return (
    <group position={position}>
      {/* Warm point light — picked up by Bloom */}
      <pointLight ref={lightRef} color="#ff7700" intensity={1.2} distance={8} decay={1.8} />
      <pointLight color="#ffffff" intensity={0.4} distance={3} decay={2} />

      {/* ── Event Horizon (jet-black sphere) ── */}
      <mesh onPointerEnter={onEnter} onPointerLeave={onLeave} onClick={onClickMesh}>
        <sphereGeometry args={[0.68, 48, 48]} />
        <meshBasicMaterial color="#000000" />
      </mesh>

      {/* ── Photon Ring (intensely bright, generates bloom halo) ── */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.78, 0.028, 12, 128]} />
        <meshStandardMaterial
          color="#fffbe8"
          emissive="#fff5cc"
          emissiveIntensity={5.0}
          transparent
          opacity={0.95}
        />
      </mesh>

      {/* ── Main Accretion Disk (equatorial plane, custom gradient shader) ── */}
      <mesh ref={diskRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.82, 2.8, 128, 6]} />
        <shaderMaterial
          vertexShader={DISK_VERT}
          fragmentShader={DISK_FRAG}
          uniforms={diskUniforms.current}
          transparent
          side={DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* ── Ghost Disk (gravitational lensing illusion — appears above event horizon) ── */}
      <mesh ref={ghostDiskRef} rotation={[Math.PI / 2.4, 0.3, 0.8]} scale={[0.62, 0.62, 0.62]}>
        <ringGeometry args={[0.82, 2.8, 96, 4]} />
        <shaderMaterial
          vertexShader={DISK_VERT}
          fragmentShader={DISK_FRAG}
          uniforms={{
            uTime:       { value: 0 },
            uInnerColor: { value: pal.inner },
            uOuterColor: { value: pal.outer },
          }}
          transparent
          side={DoubleSide}
          depthWrite={false}
          opacity={0.55}
        />
      </mesh>

      {/* ── Relativistic Jets ── */}
      <mesh ref={jetTopRef} position={[0, 2.4, 0]}>
        <cylinderGeometry args={[0.038, 0.1, 2.2, 8]} />
        <meshStandardMaterial
          color="#88ccff"
          emissive="#aaddff"
          emissiveIntensity={1.2}
          transparent
          opacity={0.7}
        />
      </mesh>
      <mesh ref={jetBotRef} position={[0, -2.4, 0]} rotation={[Math.PI, 0, 0]}>
        <cylinderGeometry args={[0.038, 0.1, 2.2, 8]} />
        <meshStandardMaterial
          color="#88ccff"
          emissive="#aaddff"
          emissiveIntensity={1.2}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* ── Universe Label ── */}
      <Html center distanceFactor={10} position={[0, -3.0, 0]} style={{ pointerEvents: "none" }}>
        <div style={{
          color: "#ff9944",
          fontSize: "10px",
          fontWeight: 700,
          fontFamily: "Inter, system-ui, sans-serif",
          textAlign: "center",
          whiteSpace: "nowrap",
          textShadow: "0 0 20px #ff6600",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}>
          {persona.universe}
        </div>
        <div style={{
          color: "#664422",
          fontSize: "8px",
          textAlign: "center",
          marginTop: 3,
          fontFamily: "Inter, system-ui, sans-serif",
        }}>
          {persona.probability}% probability
        </div>
      </Html>
    </group>
  );
}
