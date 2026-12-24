import { BufferGeometry, CatmullRomCurve3, Float32BufferAttribute, Vector3 } from "three";

const tau = Math.PI * 2;
const paths = [
  (t: number) =>
    new Vector3(
      0.71 * (Math.sin(t) + 2 * Math.sin(2 * t)),
      0.71 * (Math.cos(t) - 2 * Math.cos(2 * t)),
      -1.03 * Math.sin(3 * t),
    ),
  (t: number) => new Vector3(2.05 * Math.cos(t), 1.19 * Math.sin(2 * t), 1.1 * Math.sin(t)),
  (t: number) => new Vector3(1.69 * Math.cos(t), 1.69 * Math.sin(t), 1.24 * Math.cos(3 * t)),
];

// Sweep a lathed, bevelled profile along equal arc lengths. The inner
// grooves receive less reflected light than the exposed silver edges.
export function sculpture(index: number) {
  const path = new CatmullRomCurve3(
    Array.from({ length: 200 }, (_, i) => paths[index]((i * tau) / 200)),
    true,
  );
  path.arcLengthDivisions = 2200;
  const ribs = [196, 150, 164][index],
    sides = 72;
  const frames = path.computeFrenetFrames(ribs, true);
  const vertices: number[] = [],
    colors: number[] = [],
    faces: number[] = [];
  const profile = [
    [0, 0.83, 0.032],
    [0.08, 0.955, 0.24],
    [0.14, 0.988, 0.66],
    [0.24, 1, 1],
    [0.76, 1, 1],
    [0.86, 0.988, 0.66],
    [0.92, 0.955, 0.24],
  ];
  const rows = ribs * profile.length;
  const axis = new Vector3(),
    normal = new Vector3(),
    radial = new Vector3();
  const radius = [0.695, 0.68, 0.72][index];
  // Approximate ambient occlusion from adjacent folds once per rib.
  const curveSamples = path.getSpacedPoints(64);
  const occlusion = new Float32Array(sides);
  const ray = new Vector3();
  for (let row = 0; row < rows; row++) {
    const [offset, r, light] = profile[row % profile.length];
    const i = Math.floor(row / profile.length);
    const u = (i + offset) / ribs;
    const center = path.getPointAt(u);
    axis.lerpVectors(frames.binormals[i], frames.binormals[i + 1], offset).normalize();
    normal.lerpVectors(frames.normals[i], frames.normals[i + 1], offset).normalize();
    for (let j = 0; j < sides; j++) {
      const a = (j * tau) / sides;
      radial.copy(normal).multiplyScalar(Math.cos(a)).addScaledVector(axis, Math.sin(a));
      if (row % profile.length === 0) {
        let shade = 0;
        for (const point of curveSamples) {
          ray.subVectors(point, center);
          const dist = ray.length();
          if (dist < 1.1 || dist > 3.7) continue;
          const cosine = ray.dot(radial) / dist;
          if (cosine > 0.38) shade += (cosine - 0.38) / (dist - 1) ** 2;
        }
        occlusion[j] = Math.max(0.045, Math.exp(-shade * 0.57));
      }
      radial.multiplyScalar(r * radius).add(center);
      vertices.push(radial.x, radial.y, radial.z);
      const value = light * occlusion[j];
      colors.push(value, value, value);
      const next = (row + 1) % rows,
        k = (j + 1) % sides;
      const A = row * sides + j,
        B = row * sides + k,
        C = next * sides + j,
        D = next * sides + k;
      faces.push(A, B, C, B, D, C);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();

  return geometry;
}
