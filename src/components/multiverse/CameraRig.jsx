import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";
import { MathUtils } from "three";

const LERP_SPEED = 2.0;
const ARRIVAL_THRESHOLD = 0.06;

export default function CameraRig({ targetPosition, targetLookAt, onArrival }) {
  const { camera } = useThree();
  const arrived = useRef(false);
  const currentLookAt = useRef(new Vector3(0, 0, 0));
  const targetPosVec = useRef(new Vector3(...targetPosition));
  const targetLookVec = useRef(new Vector3(...targetLookAt));

  useEffect(() => {
    targetPosVec.current.set(...targetPosition);
    targetLookVec.current.set(...targetLookAt);
    arrived.current = false;
  }, [targetPosition, targetLookAt]);

  useFrame((_, delta) => {
    // Clamp delta to avoid teleporting on lag frames
    const t = MathUtils.clamp(delta * LERP_SPEED, 0, 0.12);

    // 1. Lerp position first
    camera.position.lerp(targetPosVec.current, t);

    // 2. Lerp the lookAt world point, then apply — order matters
    currentLookAt.current.lerp(targetLookVec.current, t);
    camera.lookAt(currentLookAt.current);

    // 3. Check arrival
    if (!arrived.current) {
      const dist = camera.position.distanceTo(targetPosVec.current);
      if (dist < ARRIVAL_THRESHOLD) {
        arrived.current = true;
        camera.position.copy(targetPosVec.current);
        camera.lookAt(targetLookVec.current);
        onArrival?.();
      }
    }
  });

  return null;
}
