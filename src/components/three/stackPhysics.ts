import { Vector3 } from "three";
import type { Layout } from "./stack";

export const fieldOfView = 16;
const step = 1 / 120;

export function createCluster(layout: Layout) {
  const balls = layout.spheres.map(([x, y, radius], i) => ({
    radius,
    projectedRadius: radius,
    inverseMass: 1 / radius ** 3,
    home: new Vector3(x, y, 0),
    position: new Vector3(x, y, 0),
    velocity: new Vector3(),
    angle: new Vector3(0, 0, Math.sin(i * 4) * 0.08),
    spin: new Vector3(),
  }));
  // Pull the camera back for the taller phone layout, keeping the vertical field of view fixed.
  const cameraZ = layout.height / (2 * Math.tan((fieldOfView * Math.PI) / 360));
  return { balls, layout, cameraZ, time: 0, remainder: 0 };
}

type Cluster = ReturnType<typeof createCluster>;
type Ball = Cluster["balls"][number];

// Sweep the segment between pointer samples so fast swipes cannot skip a sphere.
export function scatter(cluster: Cluster, x: number, y: number, dx: number, dy: number) {
  const lengthSq = dx * dx + dy * dy;
  const strength = lengthSq ? Math.min(9, Math.sqrt(lengthSq) * 12) : 7;
  for (const ball of cluster.balls) {
    const { position, velocity, spin, radius } = ball;
    const px = position.x - x;
    const py = position.y - y;
    const t = lengthSq ? Math.max(0, Math.min(1, -(px * dx + py * dy) / lengthSq)) : 0;
    const nx = px + t * dx;
    const ny = py + t * dy;
    const distance = Math.sqrt(nx * nx + ny * ny);
    const reach = radius + 0.98;
    if (distance >= reach) continue;

    const impulse = (strength * (1 - distance / reach)) / radius;
    const norm = 1 / Math.max(0.05, distance);
    const ix = impulse * (distance < 0.05 ? 0.65 : nx * norm);
    const iy = impulse * (distance < 0.05 ? 0.75 : ny * norm);
    velocity.x += ix;
    velocity.y += iy;
    velocity.z -= impulse * 0.65;
    velocity.clampLength(0, 12);
    spin.x -= iy * 0.53;
    spin.y += ix * 1.2;
    spin.z += (ix - iy) * 0.3;
    spin.clampLength(0, 15);
  }
}

function collide(a: Ball, b: Ball) {
  const dx = b.position.x - a.position.x;
  const dy = b.position.y - a.position.y;
  const limit = a.projectedRadius + b.projectedRadius;
  const distanceSq = dx * dx + dy * dy;
  if (distanceSq >= limit * limit) return;

  // Resolve the projected contact as well as the physical one. Even on a
  // depth excursion a sphere can't slip behind another and hide its label.
  const distance = Math.sqrt(distanceSq);
  const nx = distance ? dx / distance : 1;
  const ny = distance ? dy / distance : 0;
  const weight = 1 / (a.inverseMass + b.inverseMass);
  const correction = (limit - distance) * weight;
  a.position.x -= nx * correction * a.inverseMass;
  a.position.y -= ny * correction * a.inverseMass;
  b.position.x += nx * correction * b.inverseMass;
  b.position.y += ny * correction * b.inverseMass;

  const vx = b.velocity.x - a.velocity.x;
  const vy = b.velocity.y - a.velocity.y;
  const normal = vx * nx + vy * ny;
  if (normal >= 0) return;

  const impulse = -1.86 * normal * weight;
  a.velocity.x -= nx * impulse * a.inverseMass;
  a.velocity.y -= ny * impulse * a.inverseMass;
  b.velocity.x += nx * impulse * b.inverseMass;
  b.velocity.y += ny * impulse * b.inverseMass;
  const twist = (vy * nx - vx * ny) * Math.min(0.14, impulse * 0.06);
  a.spin.z += twist / a.radius;
  b.spin.z += twist / b.radius;
}

function contain(ball: Ball, axis: "x" | "y", size: number) {
  const limit = size / 2 - ball.projectedRadius - 0.035;
  const value = ball.position[axis];
  if (Math.abs(value) <= limit) return;
  ball.position[axis] = Math.sign(value) * limit;
  if (ball.velocity[axis] * value > 0) ball.velocity[axis] *= -0.78;
}

function integrate(ball: Ball, t: number) {
  const { position, velocity, home, angle, spin } = ball;
  // A weak central force plus a spring to each resting place keeps the
  // centre occupied without compressing all the labels into a single pile.
  velocity.addScaledVector(position, -0.34 * step);
  velocity.x += (home.x - position.x + 0.18 * Math.sin(t)) * 8 * step;
  velocity.y += (home.y - position.y + 0.2 * Math.cos(t * 1.17)) * 8 * step;
  velocity.z += (0.55 * Math.sin(t * 0.91) - position.z) * 9 * step;
  velocity.multiplyScalar(Math.exp(-2.7 * step));
  position.addScaledVector(velocity, step);

  // The two printed faces are pi radians apart. Settle on the nearer face
  // after a spin, with a small independent wobble at rest.
  spin.x += (0.1 * Math.cos(t) - angle.x) * 11 * step;
  spin.y += Math.sin(2 * (0.17 * Math.sin(t * 0.8) - angle.y)) * 4.5 * step;
  spin.z += (0.15 * Math.sin(t * 0.72) - angle.z) * 10 * step;
  spin.multiplyScalar(Math.exp(-3 * step));
  angle.addScaledVector(spin, step);
}

export function advance(cluster: Cluster, delta: number) {
  const { balls, layout } = cluster;
  // Bound catch-up work after a slow frame or a tab switch.
  cluster.remainder += Math.min(delta, 0.05);
  while (cluster.remainder >= step) {
    cluster.remainder -= step;
    cluster.time += step;
    for (let i = 0; i < balls.length; i++) {
      const ball = balls[i];
      integrate(ball, cluster.time * (0.75 + i * 0.022) + i * 2.4);
      // Include the wider silhouettes near the edges of the perspective view.
      const { x, y, z } = ball.position;
      const depth = cluster.cameraZ - z;
      const extent = Math.sqrt(cluster.cameraZ ** 2 + x * x + y * y);
      ball.projectedRadius = ball.radius * Math.max(1, extent / depth);
    }
    for (let pass = 0; pass < 4; pass++) {
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) collide(balls[i], balls[j]);
        contain(balls[i], "x", layout.width);
        contain(balls[i], "y", layout.height);
      }
    }
  }
}
