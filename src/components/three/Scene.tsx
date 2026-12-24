"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import { MathUtils, Mesh } from "three";
import { sculpture } from "./geometry";

interface Props {
  index: number;
  running: boolean;
  onReady: () => void;
  onLost: () => void;
}

function Metal({ index, running, onReady, onLost }: Props) {
  const mesh = useRef<Mesh>(null);
  const geometry = useMemo(() => sculpture(index), [index]);
  const { gl, invalidate, setDpr } = useThree();
  const time = useRef(0);
  const slowFrames = useRef(0);
  useEffect(() => {
    const el = gl.domElement;
    el.addEventListener("webglcontextlost", onLost);
    const frame = requestAnimationFrame(() => {
      invalidate();
      onReady();
    });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("webglcontextlost", onLost);
      geometry.dispose();
    };
  }, [gl, invalidate, onReady, onLost, geometry]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(invalidate, 1000 / 30);
    return () => clearInterval(timer);
  }, [running, invalidate]);
  useFrame(({ pointer }, dt) => {
    if (!mesh.current || !running) return;
    // Reduce fill cost after sustained frame drops. Ignore tab switches.
    if (dt < 0.25 && dt > 0.052) slowFrames.current++;
    else slowFrames.current = Math.max(0, slowFrames.current - 1);
    if (slowFrames.current === 20) setDpr(1);
    const delta = Math.min(dt, 0.06);
    const t = (time.current += delta);
    const rot = mesh.current.rotation;
    rot.y = MathUtils.damp(rot.y, 0.18 + Math.sin(t * 0.25) * 0.34 + pointer.x * 0.27, 4, delta);
    rot.x = MathUtils.damp(rot.x, -0.22 + Math.sin(t * 0.3) * 0.18 - pointer.y * 0.24, 4, delta);
    rot.z = [0.39, 0.7, 0.22][index] + t * 0.074;
  });
  return (
    <mesh ref={mesh} geometry={geometry} rotation={[-0.22, 0.18, [0.39, 0.7, 0.22][index]]}>
      <meshStandardMaterial color="#efefef" vertexColors metalness={0.96} roughness={0.255} />
    </mesh>
  );
}

export default function Scene(props: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 11.25], fov: 34 }}
      frameloop="demand"
      dpr={[1, 1.65]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={null}
    >
      <Environment resolution={128} frames={1}>
        <color attach="background" args={["#151515"]} />
        <Lightformer position={[-3, 5, 2]} target={[0, 0, 0]} scale={[7, 3]} intensity={4} />
        <Lightformer position={[5, 1, 2]} target={[0, 0, 0]} scale={[1.4, 8]} intensity={4} />
        <Lightformer position={[-5, -1, -1]} target={[0, 0, 0]} scale={[2, 8]} intensity={3} />
        <Lightformer position={[0, 3, -5]} target={[0, 0, 0]} scale={[9, 4]} intensity={7} />
        <Lightformer position={[0, -5, 1]} target={[0, 0, 0]} scale={[7, 1]} intensity={2} />
        <Lightformer position={[0, 1, 5]} target={[0, 0, 0]} scale={[4, 0.8]} intensity={1.1} />
      </Environment>
      <Metal key={props.index} {...props} />
    </Canvas>
  );
}
