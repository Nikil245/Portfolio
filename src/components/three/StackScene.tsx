"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CanvasTexture, Group, RepeatWrapping, SphereGeometry, SRGBColorSpace } from "three";
import { narrow, technologies, wide } from "./stack";
import { advance, createCluster, fieldOfView, scatter } from "./stackPhysics";

interface Props {
  running: boolean;
  onReady: () => void;
  onFailure: () => void;
}

function printStack(sprite: string) {
  const icons = new DOMParser().parseFromString(sprite, "image/svg+xml");
  const font = getComputedStyle(document.body).fontFamily;
  return technologies.map(([name, symbol, color]) => {
    const logo = icons.getElementById(symbol)!;
    const [, , width, height] = logo.getAttribute("viewBox")!.split(" ").map(Number);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#faf9f6";
    ctx.fillRect(0, 0, 512, 512);

    const size = 148;
    ctx.save();
    ctx.translate(256, 220);
    ctx.scale(size / height, size / height);
    ctx.translate(-width / 2, -height / 2);
    ctx.fillStyle = color;
    for (const path of logo.querySelectorAll("path")) ctx.fill(new Path2D(path.getAttribute("d")!));
    ctx.restore();
    ctx.fillStyle = "#111216";
    ctx.textAlign = "center";
    ctx.font = "750 44px " + font;
    ctx.fillText(name, 256, 347, 285);

    // One square texture spans half the equator, with a second copy on the back.
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    map.wrapS = RepeatWrapping;
    map.repeat.x = 2;
    map.anisotropy = 2;
    return map;
  });
}

function Spheres({ running, onReady, onFailure, maps }: Props & { maps: CanvasTexture[] }) {
  const group = useRef<Group>(null);
  const gl = useThree((state) => state.gl);
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const layout = size.width > size.height ? wide : narrow;
  const zoom = Math.min(size.width / layout.width, size.height / layout.height);
  const cluster = useMemo(() => createCluster(layout), [layout]);
  const geometry = useMemo(() => new SphereGeometry(1, 48, 32), []);
  const drawn = useRef(false);
  useEffect(() => () => geometry.dispose(), [geometry]);
  useLayoutEffect(() => {
    camera.position.setZ(cluster.cameraZ);
  }, [camera, cluster]);

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onFailure);
    return () => canvas.removeEventListener("webglcontextlost", onFailure);
  }, [gl, onFailure]);

  useEffect(() => {
    if (!running) return;
    const canvas = gl.domElement;
    let previous: { x: number; y: number } | undefined;
    const clear = () => {
      previous = undefined;
    };
    const move = (event: PointerEvent) => {
      if (!event.isPrimary) return;
      const rect = canvas.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / zoom;
      const y = (rect.top + rect.height / 2 - event.clientY) / zoom;
      const dx = previous ? x - previous.x : 0;
      const dy = previous ? y - previous.y : 0;
      if (!previous || dx || dy) scatter(cluster, x, y, dx, dy);
      previous = { x, y };
    };
    canvas.addEventListener("pointermove", move, { passive: true });
    canvas.addEventListener("pointerdown", move, { passive: true });
    canvas.addEventListener("pointerleave", clear);
    canvas.addEventListener("pointercancel", clear);
    return () => {
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", move);
      canvas.removeEventListener("pointerleave", clear);
      canvas.removeEventListener("pointercancel", clear);
    };
  }, [running, cluster, gl, zoom]);

  useFrame((_, delta) => {
    if (!group.current) return;
    if (running) advance(cluster, delta);
    cluster.balls.forEach(({ position, angle, radius }, i) => {
      const mesh = group.current!.children[i];
      // Move along the viewing ray so depth changes don't shift hit targets.
      const { x, y, z } = position;
      const depth = 1 - z / cluster.cameraZ;
      mesh.position.set(x * depth, y * depth, z);
      mesh.rotation.set(
        angle.x + Math.atan2(y, cluster.cameraZ),
        angle.y - Math.atan2(x, cluster.cameraZ),
        angle.z,
        "YXZ",
      );
      mesh.scale.setScalar(radius);
    });
    if (!drawn.current) {
      drawn.current = true;
      onReady();
    }
  });

  return (
    <group ref={group}>
      {maps.map((map, i) => (
        <mesh key={technologies[i][0]} geometry={geometry}>
          <meshStandardMaterial map={map} roughness={0.22} metalness={0.08} />
        </mesh>
      ))}
    </group>
  );
}

export default function StackScene(props: Props) {
  const { running, onFailure } = props;
  const [maps, setMaps] = useState<CanvasTexture[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    let textures: CanvasTexture[] = [];
    Promise.all([
      fetch("/icons/skills.svg", { signal: controller.signal }).then((res) => res.text()),
      document.fonts.ready,
    ])
      .then(([sprite]) => {
        if (controller.signal.aborted) return;
        textures = printStack(sprite);
        setMaps(textures);
      })
      .catch(() => {
        if (!controller.signal.aborted) onFailure();
      });
    return () => {
      controller.abort();
      textures.forEach((map) => map.dispose());
    };
  }, [onFailure]);

  if (!maps.length) return null;
  return (
    <Canvas
      flat
      camera={{ fov: fieldOfView, near: 1, far: 80 }}
      frameloop={running ? "always" : "demand"}
      dpr={[1.25, 1.75]}
      gl={{ alpha: true, antialias: true }}
      resize={{ scroll: false }}
    >
      <ambientLight intensity={0.47} />
      <directionalLight position={[-5, 7, 2]} intensity={1.45} />
      <directionalLight position={[5, 1, -4]} intensity={2.2} color="#ebeff3" />
      <Environment resolution={64} frames={1}>
        <Lightformer position={[-3, 5, 3]} scale={[6, 3]} target={[0, 0, 0]} intensity={3} />
        <Lightformer position={[5, 1, 2]} scale={[1, 7]} target={[0, 0, 0]} intensity={2} />
        <Lightformer position={[0, 0, 5]} scale={[5, 4]} target={[0, 0, 0]} intensity={1.65} />
        <Lightformer position={[-2, -5, -3]} scale={[8, 2]} target={[0, 0, 0]} intensity={2} />
      </Environment>
      <Spheres {...props} maps={maps} />
    </Canvas>
  );
}
