import { useRef, useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { CatmullRomCurve3, Vector3, MathUtils } from "three";

const HUB_POS  = new Vector3(0, 2, 14);
const HUB_LOOK = new Vector3(0, 0, 0);

const APPROACH_DURATION = 5.5;   // seconds
const ARRIVAL_DURATION  = 4.0;

// Camera sweeps dramatically toward a black hole
function buildApproachCurve(bhPos) {
  const [bx, by, bz] = bhPos;
  return new CatmullRomCurve3([
    new Vector3(0, 2, 14),
    new Vector3(bx * 0.4 - 2, by + 3.5, bz + 9),
    new Vector3(bx + 1.5, by + 1.2, bz + 4),
    new Vector3(bx + 0.4, by + 0.25, bz + 1.1),
  ], false, "catmullrom", 0.5);
}

// Camera flies into the universe after the wormhole
function buildArrivalCurve(ux) {
  return new CatmullRomCurve3([
    new Vector3(ux, 2.5, 18),
    new Vector3(ux - 1.2, 1.0, 10),
    new Vector3(ux, 0.6, 5),
  ], false, "catmullrom", 0.5);
}

export default function CinematicCamera({
  phase,
  selectedIndex,
  bhPositions,
  onWormholeReady,
  onArrived,
}) {
  const { camera } = useThree();
  const progress     = useRef(0);
  const currentLook  = useRef(HUB_LOOK.clone());
  const signaled     = useRef(false);

  // Build curves when selection changes
  const approachCurve = useMemo(() => {
    if (selectedIndex === null) return null;
    return buildApproachCurve(bhPositions[selectedIndex]);
  }, [selectedIndex, bhPositions]);

  const arrivalCurve = useMemo(() => {
    if (selectedIndex === null) return null;
    return buildArrivalCurve(selectedIndex * 300);
  }, [selectedIndex]);

  // Reset progress whenever phase or target changes
  useEffect(() => {
    progress.current = 0;
    signaled.current = false;
  }, [phase, selectedIndex]);

  useFrame((state, delta) => {
    const dt = MathUtils.clamp(delta, 0, 0.05);

    if (phase === "hub") {
      // Gentle drift at hub
      const t = state.clock.elapsedTime;
      const tx = Math.sin(t * 0.12) * 0.6;
      const ty = 2 + Math.sin(t * 0.08) * 0.3;
      camera.position.lerp(new Vector3(tx, ty, 14), dt * 1.2);
      currentLook.current.lerp(HUB_LOOK, dt * 2);
      camera.lookAt(currentLook.current);
      return;
    }

    if (phase === "approaching" && approachCurve) {
      progress.current = Math.min(progress.current + dt / APPROACH_DURATION, 1);
      const pos = approachCurve.getPoint(progress.current);
      camera.position.copy(pos);

      const [bx, by, bz] = bhPositions[selectedIndex];
      currentLook.current.lerp(new Vector3(bx, by, bz), dt * 6);
      camera.lookAt(currentLook.current);

      // Signal when camera is very close — trigger wormhole
      if (!signaled.current && progress.current > 0.92) {
        signaled.current = true;
        onWormholeReady?.();
      }
      return;
    }

    if (phase === "arriving" && arrivalCurve) {
      progress.current = Math.min(progress.current + dt / ARRIVAL_DURATION, 1);
      const pos = arrivalCurve.getPoint(progress.current);
      camera.position.copy(pos);

      const ux = selectedIndex * 300;
      currentLook.current.lerp(new Vector3(ux, 0, 0), dt * 5);
      camera.lookAt(currentLook.current);

      if (!signaled.current && progress.current > 0.97) {
        signaled.current = true;
        onArrived?.();
      }
      return;
    }

    if (phase === "persona") {
      // Slow cinematic orbit around planet
      const ux  = selectedIndex * 300;
      const t   = state.clock.elapsedTime;
      const r   = 0.25;
      const tx  = ux + Math.sin(t * 0.18) * r;
      const ty  = 0.6 + Math.sin(t * 0.12) * 0.1;
      const tz  = 5.0 + Math.cos(t * 0.18) * r * 0.4;
      camera.position.lerp(new Vector3(tx, ty, tz), dt * 0.8);
      currentLook.current.lerp(new Vector3(ux, 0, 0), dt * 1.5);
      camera.lookAt(currentLook.current);
    }
  });

  return null;
}
