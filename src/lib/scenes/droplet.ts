import { Color, Mesh, ShaderMaterial, SphereGeometry } from "three";
import { createStage } from "@/lib/scenes/stage";

/** The TechVenura droplet: brand mark as glass, with the current running through it. */

const vertexShader = `
uniform float uTime;
uniform float uStir;
uniform float uMelt;
varying vec3 vNormalView;
varying vec3 vView;
varying vec3 vShape;

// Sphere direction to a point on the teardrop, with the surface rippling.
vec3 shape(vec3 d) {
  float polar = acos(clamp(d.y, -1.0, 1.0));
  float pinch = pow(max(sin(polar * 0.5), 0.0001), 1.35);
  vec3 p = vec3(d.x * pinch * 1.12, d.y * 1.12 + 0.1, d.z * pinch * 1.12);
  float low = smoothstep(1.1, -0.4, d.y);
  float ripple = sin(d.x * 3.1 + uTime * 1.3) * sin(d.y * 2.7 - uTime * 1.05) * sin(d.z * 3.3 + uTime * 0.9);
  float fine = sin(d.x * 7.0 - uTime * 3.4) * sin(d.y * 6.0 + uTime * 3.0);
  p *= 1.0 + low * (ripple * (0.05 + uStir * 0.12) + fine * uStir * 0.035);
  p.y = mix(p.y, p.y * 0.18 - 0.5, uMelt);
  p.xz *= 1.0 + uMelt * 0.7;
  return p;
}

void main() {
  vec3 d = normalize(position);
  vec3 side = normalize(cross(d, abs(d.y) > 0.95 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(side, d);
  vec3 p = shape(d);
  vec3 a = shape(normalize(d + side * 0.01)) - shape(normalize(d - side * 0.01));
  vec3 b = shape(normalize(d + up * 0.01)) - shape(normalize(d - up * 0.01));
  vec3 n = normalize(cross(a, b));
  n *= sign(dot(n, d));
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  vNormalView = normalMatrix * n;
  vView = -view.xyz;
  vShape = p;
  gl_Position = projectionMatrix * view;
}`;

const fragmentShader = `
uniform float uTime;
uniform float uMelt;
uniform float uDark;
uniform vec3 uColorA;
uniform vec3 uColorB;
varying vec3 vNormalView;
varying vec3 vView;
varying vec3 vShape;

void main() {
  vec3 n = normalize(vNormalView);
  vec3 v = normalize(vView);
  float facing = clamp(dot(n, v), 0.0, 1.0);
  float rim = pow(1.0 - facing, 2.2);

  vec3 body = mix(uColorB, uColorA, smoothstep(-0.9, 0.95, vShape.y));
  vec3 colour = body * mix(0.80, 1.0, uDark * 0.4 + 0.6 * facing);

  // Light gathers on the side away from the lamp, as it does in water.
  float gather = pow(max(dot(n, normalize(vec3(0.45, -0.75, 0.5))), 0.0), 2.6);
  colour += mix(uColorB, vec3(1.0), 0.45) * gather * 0.55;

  // The current from the logo, moving inside.
  float w1 = vShape.y + 0.22 + 0.10 * sin(vShape.x * 4.2 - uTime * 1.5);
  float w2 = vShape.y + 0.44 + 0.07 * sin(vShape.x * 5.0 - uTime * 1.2 + 1.4);
  float inside = smoothstep(0.25, 0.75, facing);
  float lines = exp(-w1 * w1 * 900.0) + 0.6 * exp(-w2 * w2 * 1300.0);
  colour += vec3(1.0) * lines * inside * 0.7;

  // A slim crescent of light that follows the left shoulder, and a faint one opposite.
  float side = length(n.xy);
  float angle = atan(n.y, -n.x);
  float glass = smoothstep(0.66, 0.74, side) * (1.0 - smoothstep(0.80, 0.88, side))
    * smoothstep(-0.35, 0.05, angle) * (1.0 - smoothstep(0.25, 0.62, angle)) * 0.8;
  float far = atan(-n.y, n.x);
  glass += smoothstep(0.78, 0.86, side) * (1.0 - smoothstep(0.90, 0.96, side))
    * smoothstep(0.0, 0.3, far) * (1.0 - smoothstep(0.6, 1.0, far)) * 0.35;
  colour = mix(colour, vec3(1.0), clamp(glass, 0.0, 1.0));
  colour += body * rim * mix(0.1, 0.9, uDark);

  float alpha = mix(0.72, 0.98, rim) + lines * inside * 0.3 + glass;
  alpha = clamp(alpha, 0.0, 1.0) * (1.0 - smoothstep(0.55, 1.0, uMelt));
  // Soften the last sliver of the outline so the edge stays smooth.
  alpha *= smoothstep(0.0, 0.16, facing);
  gl_FragColor = vec4(clamp(colour, 0.0, 1.0), alpha);
}`;

const raw = (hex: string) => new Color().setStyle(hex, "srgb-linear");

export function mountDroplet(canvas: HTMLCanvasElement, input: { melt: () => number }) {
  return createStage(canvas, 28, ({ scene, camera }) => {
    camera.position.set(0, 0, 6.2);
    const uniforms = {
      uTime: { value: 2 },
      uStir: { value: 0 },
      uMelt: { value: 0 },
      uDark: { value: 0 },
      uColorA: { value: raw("#1746D1") },
      uColorB: { value: raw("#0B9A8E") },
    };
    const geometry = new SphereGeometry(1, 128, 96);
    const material = new ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true });
    const drop = new Mesh(geometry, material);
    drop.frustumCulled = false;
    scene.add(drop);

    return {
      theme: (dark) => {
        uniforms.uDark.value = dark ? 1 : 0;
        uniforms.uColorA.value = raw(dark ? "#3F83FF" : "#1746D1");
        uniforms.uColorB.value = raw(dark ? "#22BFB0" : "#0B9A8E");
      },
      frame: ({ time, pointer, stir, still }) => {
        uniforms.uTime.value = 2 + time;
        uniforms.uStir.value = stir;
        uniforms.uMelt.value = still ? 0 : input.melt();
        drop.rotation.set(pointer.y * 0.28, pointer.x * 0.5, -pointer.x * 0.2);
        drop.position.y = still ? 0 : Math.sin(time * 0.9) * 0.05;
      },
      dispose: () => {
        geometry.dispose();
        material.dispose();
      },
    };
  });
}
