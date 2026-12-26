import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import {
  BufferGeometry,
  Color,
  Euler,
  Float32BufferAttribute,
  Group,
  LatheGeometry,
  MathUtils,
  Vector2,
  Vector3,
} from "three";

const tau = 2 * Math.PI;
const orange = "#ff530a";

// Revolve a stepped profile. Darken the inner walls of the cooling fins to
// approximate occlusion without a screen-space pass or shadow maps.
function housing() {
  const profile: Vector2[] = [];
  const shades: Color[] = [];
  const add = (r: number, y: number, shade: number) => {
    profile.push(new Vector2(r, y));
    shades.push(new Color().setScalar(shade));
  };
  add(0, 0.065, 0.02);
  for (let i = 0; i < 13; i++) {
    const y = 0.07 + i * 0.09;
    const r = (offset: number) => Math.sqrt(1.41 ** 2 - (y + offset) ** 2);
    add(r(0) - 0.15, y, 0.018);
    add(r(0) - 0.014, y, 0.04);
    add(r(0), y + 0.009, 0.24);
    add(r(0.018), y + 0.018, 0.27);
    add(r(0.057), y + 0.057, 0.32);
    add(r(0.068) - 0.004, y + 0.068, 0.65);
    add(r(0.07) - 0.015, y + 0.07, 0.8);
    add(r(0.07) - 0.12, y + 0.07, 0.025);
  }
  add(0.6, 1.25, 0.09);
  add(0.64, 1.26, 0.38);
  add(0.61, 1.31, 0.5);
  add(0.58, 1.32, 0.7);
  add(0.52, 1.32, 0.24);
  add(0.51, 1.29, 0.08);
  add(0.44, 1.29, 0.04);
  add(0.4, 1.32, 0.55);
  add(0.36, 1.32, 0.29);
  add(0.34, 1.27, 0.04);
  add(0, 1.27, 0.02);
  const geometry = new LatheGeometry(profile, 128);
  const colors: number[] = [];
  for (let i = 0; i < geometry.attributes.position.count; i++) {
    shades[i % shades.length].toArray(colors, colors.length);
  }
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  return geometry;
}

function Core() {
  const shell = useMemo(() => housing(), []);
  useEffect(() => () => shell.dispose(), [shell]);
  return (
    <group rotation={[0.65, 0, -0.55, "ZXY"]}>
      {[1, -1].map((side) => (
        <group key={side} scale={[1, side, 1]}>
          <mesh geometry={shell}>
            <meshStandardMaterial vertexColors color="#9d9b98" metalness={0.91} roughness={0.32} />
          </mesh>
          <mesh position-y={1.295} rotation-x={Math.PI / 2}>
            <torusGeometry args={[0.475, 0.019, 10, 96]} />
            <meshBasicMaterial color={orange} toneMapped={false} />
          </mesh>
          <mesh position-y={1.28} scale={[0.31, 0.13, 0.31]}>
            <sphereGeometry args={[1, 48, 24]} />
            <meshStandardMaterial color={orange} emissive="#e43500" metalness={0.45} roughness={0.24} />
          </mesh>
        </group>
      ))}
      <mesh>
        <cylinderGeometry args={[1.34, 1.34, 0.14, 128]} />
        <meshStandardMaterial color="#f64a04" emissive="#fa3800" roughness={0.32} metalness={0.4} />
      </mesh>
      <mesh rotation-x={Math.PI / 2}>
        <torusGeometry args={[1.365, 0.026, 10, 128]} />
        <meshBasicMaterial color="#ff8a36" toneMapped={false} />
      </mesh>
    </group>
  );
}

// Radius, inclination, roll, orbital speed and agent positions on each plane.
const tracks = [
  { radius: 3, tilt: 1.14, roll: 0.42, speed: 0.074, agents: [0.22, 2.94, 4.58] },
  { radius: 2.83, tilt: -0.99, roll: -0.68, speed: -0.064, agents: [0.15, 3.39, 5.48] },
  { radius: 2.72, tilt: 1.02, roll: 1.37, speed: 0.052, agents: [0.63, 4.02] },
];
const sizes = [0.215, 0.25, 0.082, 0.245, 0.19, 0.09, 0.12, 0.175];
const metals = ["#2b2a29", "#d9d6cf", orange, "#c3c2bd", "#373635", "#353535", orange, "#393938"];

function paths() {
  const lines: number[] = [],
    dust: number[] = [];
  const point = new Vector3();
  // Seeded positions keep the still and interactive views aligned.
  let seed = 7842;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const { radius, tilt, roll } of tracks) {
    const plane = new Euler(tilt, 0, roll, "ZXY");
    for (let i = 0; i < 300; i++) {
      for (const t of [i, i + 1]) {
        const a = (tau * t) / 300;
        point.set(radius * Math.cos(a), radius * Math.sin(a), 0).applyEuler(plane);
        lines.push(...point.toArray());
      }
      const angle = random() * tau;
      const r = radius + (random() - 0.5) * (0.07 + random() * 0.82);
      point.set(r * Math.cos(angle), r * Math.sin(angle), (random() - 0.5) * 0.2).applyEuler(plane);
      dust.push(...point.toArray());
    }
  }
  return { lines: new Float32BufferAttribute(lines, 3), dust: new Float32BufferAttribute(dust, 3) };
}

export function Engine({ clock }: { clock: RefObject<number> }) {
  const { lines, dust } = useMemo(() => paths(), []);
  const nodes = useRef<Group>(null);
  const packets = useRef<Group>(null);
  const wires = useRef<BufferGeometry>(null);
  const connections = useMemo(() => new Float32BufferAttribute(new Float32Array(sizes.length * 12), 3), []);
  const planes = useMemo(() => tracks.map(({ tilt, roll }) => new Euler(tilt, 0, roll, "ZXY")), []);
  useFrame(() => {
    const t = clock.current;
    if (!nodes.current || !packets.current || !wires.current) return;
    const agents = nodes.current.children;
    const signals = packets.current.children;
    const positions = wires.current.attributes.position;
    let index = 0;
    tracks.forEach(({ agents: angles, radius, speed }, j) => {
      for (const angle of angles) {
        const a = angle + t * speed;
        const p = agents[index].position;
        p.set(Math.cos(a) * radius, Math.sin(a) * radius, 0).applyEuler(planes[j]);
        const packet = signals[index];
        const phase = (index * 0.37 + t * 0.36) % 1;
        packet.position.copy(p).multiplyScalar(0.48 + 0.52 * (index % 2 ? phase : 1 - phase));
        packet.scale.setScalar(Math.sin(phase * Math.PI) * 0.031);
        index++;
      }
    });
    agents.forEach(({ position: p }, i) => {
      const q = agents[(i + 3) % agents.length].position;
      positions.setXYZ(i * 4, 0, 0, 0);
      positions.setXYZ(i * 4 + 1, p.x, p.y, p.z);
      positions.setXYZ(i * 4 + 2, p.x, p.y, p.z);
      positions.setXYZ(i * 4 + 3, q.x, q.y, q.z);
    });
    positions.needsUpdate = true;
  });
  return (
    <>
      <Core />
      <lineSegments>
        <bufferGeometry>
          <primitive attach="attributes-position" object={lines} />
        </bufferGeometry>
        <lineBasicMaterial color="#77736d" transparent opacity={0.76} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <primitive attach="attributes-position" object={dust} />
        </bufferGeometry>
        <pointsMaterial color="#77736d" size={0.039} transparent opacity={0.65} />
      </points>
      <lineSegments frustumCulled={false}>
        <bufferGeometry ref={wires}>
          <primitive attach="attributes-position" object={connections} />
        </bufferGeometry>
        <lineBasicMaterial color="#88827b" transparent opacity={0.45} />
      </lineSegments>
      <group ref={nodes}>
        {sizes.map((size, i) => (
          <group key={i} scale={size} rotation={[0.35, 0, MathUtils.degToRad(i * 40 - 30), "ZXY"]}>
            <mesh>
              <sphereGeometry args={[1, 40, 28]} />
              <meshStandardMaterial
                color={metals[i]}
                metalness={0.76}
                roughness={0.28}
                emissive={metals[i] === orange ? "#eb3700" : "#000"}
              />
            </mesh>
            {size > 0.15 && (
              <mesh rotation-x={Math.PI / 2}>
                <torusGeometry args={[1, 0.041, 8, 56]} />
                <meshBasicMaterial color={orange} toneMapped={false} />
              </mesh>
            )}
          </group>
        ))}
      </group>
      <group ref={packets}>
        {sizes.map((_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[1, 10, 8]} />
            <meshBasicMaterial color={orange} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </>
  );
}
