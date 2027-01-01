import {
  AdditiveBlending,
  BackSide,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CircleGeometry,
  Color,
  Mesh,
  Points,
  ShaderMaterial,
  Vector2,
  Vector3,
  type Scene,
} from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";

/*
 * Weather for the studio: a wet floor that mirrors the product in its
 * puddles, a slow haze the backlight scatters through, and dust in the beam.
 * All three are drawn in shaders, with no textures to download.
 */

const NOISE = /* glsl */ `
float hash3(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash3(i), hash3(i + vec3(1, 0, 0)), f.x), mix(hash3(i + vec3(0, 1, 0)), hash3(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash3(i + vec3(0, 0, 1)), hash3(i + vec3(1, 0, 1)), f.x), mix(hash3(i + vec3(0, 1, 1)), hash3(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}
// Fades to nothing before the canvas edges, so nothing ends in a hard line on the page.
uniform vec2 uResolution;
float feather() {
  vec2 s = gl_FragCoord.xy / uResolution;
  return smoothstep(0.0, 0.16, s.x) * smoothstep(1.0, 0.84, s.x) * smoothstep(0.0, 0.08, s.y) * smoothstep(1.0, 0.62, s.y);
}
float fbm3(vec3 p) {
  float sum = 0.0;
  float amp = 0.55;
  for (int i = 0; i < 3; i++) {
    sum += amp * noise3(p);
    p = p * 2.03 + vec3(1.7, 9.2, 4.1);
    amp *= 0.5;
  }
  return sum;
}`;

/* ---------- Wet floor ---------- */

const wetShader = {
  name: "WetFloor",
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    uTime: { value: 0 },
    uRadius: { value: 6 },
    uBase: { value: new Color("#0A1322") },
    uBaseAlpha: { value: 0.5 },
    uStrength: { value: 1 },
    uResolution: { value: new Vector2(1, 1) },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec3 vWorld;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vec4 world = modelMatrix * vec4(position, 1.0);
      vWorld = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uRadius;
    uniform vec3 uBase;
    uniform float uBaseAlpha;
    uniform float uStrength;
    varying vec4 vUv;
    varying vec3 vWorld;
    ${NOISE}

    // Rings spreading from drops that land one after another.
    vec2 ripples(vec2 p) {
      vec2 push = vec2(0.0);
      for (int i = 0; i < 4; i++) {
        float fi = float(i);
        float cycle = uTime * 0.55 + fi * 0.25;
        float n = floor(cycle);
        float age = fract(cycle);
        vec2 centre = (vec2(hash3(vec3(n, fi, 1.0)), hash3(vec3(fi, n, 7.0))) - 0.5) * 7.0;
        vec2 d = p - centre;
        float r = length(d);
        float wave = sin((r - age * 1.6) * 38.0) * exp(-abs(r - age * 1.6) * 9.0) * (1.0 - age);
        push += normalize(d + 1e-4) * wave;
      }
      return push;
    }

    void main() {
      vec2 p = vWorld.xz;
      // Puddles pool in the low spots of a slightly uneven floor.
      float puddle = smoothstep(0.46, 0.6, fbm3(vec3(p * 0.42, 2.3)));
      float grain = noise3(vec3(p * 38.0, 0.0));
      vec2 tilt = vec2(noise3(vec3(p * 3.0, 5.0)), noise3(vec3(p * 3.0, 11.0))) - 0.5;
      vec2 offset = tilt * mix(0.018, 0.0025, puddle) + ripples(p) * 0.006 * puddle;

      // Dry concrete blurs the reflection; standing water keeps it sharp.
      float spread = mix(0.028, 0.0015, puddle) * (0.7 + grain * 0.6);
      vec4 uv = vUv;
      uv.xy += offset * uv.w;
      vec4 reflection = vec4(0.0);
      for (int i = 0; i < 8; i++) {
        float a = float(i) * 2.3999632;
        vec2 tap = vec2(cos(a), sin(a)) * spread * sqrt(float(i) + 0.5) * 0.45 * uv.w;
        reflection += texture2DProj(tDiffuse, vec4(uv.xy + tap, uv.zw));
      }
      reflection /= 8.0;

      vec3 view = normalize(cameraPosition - vWorld);
      float fresnel = 0.04 + 0.96 * pow(1.0 - clamp(view.y, 0.0, 1.0), 5.0);
      float shine = clamp(mix(0.32, 1.0, puddle) * (0.55 + fresnel) * uStrength, 0.0, 1.0);

      float fade = (1.0 - smoothstep(uRadius * 0.2, uRadius, length(p))) * feather();
      vec3 base = uBase * (0.85 + grain * 0.3);
      // The reflection texture is premultiplied, so empty sky leaves the floor showing.
      vec3 colour = base * uBaseAlpha * (1.0 - reflection.a * shine) + reflection.rgb * shine * color;
      float alpha = uBaseAlpha * (1.0 - reflection.a * shine) + reflection.a * shine;
      gl_FragColor = vec4(colour, alpha) * fade;

      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};

export function createWetFloor(scene: Scene, radius = 6) {
  const floor = new Reflector(new CircleGeometry(radius, 96), {
    shader: wetShader,
    textureWidth: 1024,
    textureHeight: 1024,
    clipBias: 0.002,
    multisample: 4,
    color: new Color(1, 1, 1),
  });
  floor.rotation.x = -Math.PI / 2;
  floor.renderOrder = -2;
  const material = floor.material as ShaderMaterial;
  material.transparent = true;
  material.premultipliedAlpha = true;
  material.depthWrite = false;
  material.uniforms.uRadius.value = radius;
  scene.add(floor);

  return {
    floor,
    setSize: (width: number, height: number) => {
      floor.getRenderTarget().setSize(Math.round(width * 0.6), Math.round(height * 0.6));
      material.uniforms.uResolution.value.set(width, height);
    },
    tick: (time: number) => {
      material.uniforms.uTime.value = time;
    },
    theme: (dark: boolean) => {
      material.uniforms.uBase.value.set(dark ? "#0A1424" : "#C9D3DD");
      material.uniforms.uBaseAlpha.value = dark ? 0.42 : 0.22;
      material.uniforms.uStrength.value = dark ? 1 : 0.8;
    },
    dispose: () => {
      floor.dispose();
      floor.geometry.dispose();
      material.dispose();
    },
  };
}

/* ---------- Volumetric haze ---------- */

const fogVertex = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`;

const fogFragment = /* glsl */ `
uniform vec3 uMin;
uniform vec3 uMax;
uniform float uTime;
uniform vec3 uLight;
uniform vec3 uTarget;
uniform vec3 uLightColour;
uniform vec3 uAmbient;
uniform float uDensity;
uniform float uCone;
varying vec3 vWorld;
${NOISE}

float density(vec3 p) {
  vec3 drift = vec3(uTime * 0.06, -uTime * 0.015, uTime * 0.04);
  float n = fbm3(p * 0.62 + drift);
  float lying = exp(-max(p.y, 0.0) * 0.7);
  // Thins out towards the sides and top of the volume, so it has no visible walls.
  vec3 inside = min(p - uMin, uMax - p);
  float walls = smoothstep(0.0, 3.5, min(inside.x, inside.z)) * smoothstep(0.0, 3.0, uMax.y - p.y);
  return smoothstep(0.38, 0.9, n) * lying * walls;
}

void main() {
  vec3 origin = cameraPosition;
  vec3 ray = normalize(vWorld - origin);
  // Where the ray enters the box; it leaves at this back face.
  vec3 inv = 1.0 / ray;
  vec3 t0 = (uMin - origin) * inv;
  vec3 t1 = (uMax - origin) * inv;
  vec3 near = min(t0, t1);
  float enter = max(max(max(near.x, near.y), near.z), 0.0);
  float leave = length(vWorld - origin);

  const int STEPS = 22;
  float step = (leave - enter) / float(STEPS);
  // Interleaved gradient noise hides the banding between steps.
  float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  vec3 axis = normalize(uTarget - uLight);
  vec3 light = vec3(0.0);
  float through = 1.0;

  for (int i = 0; i < STEPS; i++) {
    vec3 p = origin + ray * (enter + (float(i) + jitter) * step);
    float d = density(p) * uDensity;
    if (d < 0.001) continue;
    vec3 toLight = uLight - p;
    float distance = length(toLight);
    toLight /= distance;
    float beam = smoothstep(uCone, uCone + 0.08, dot(-toLight, axis)) / (1.0 + distance * distance * 0.02);
    // Henyey–Greenstein: haze glows brightest when you look towards the lamp.
    float g = 0.55;
    float mu = dot(ray, toLight);
    float phase = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * mu, 1.5) * 0.25;
    vec3 scatter = uAmbient + uLightColour * beam * phase * 6.0;
    float absorb = d * step;
    light += through * scatter * absorb;
    through *= exp(-absorb);
    if (through < 0.02) break;
  }
  gl_FragColor = vec4(light, 1.0 - through) * feather();
}`;

export function createHaze(
  scene: Scene,
  options: { min: Vector3; max: Vector3; light: Vector3; target: Vector3 },
) {
  const size = options.max.clone().sub(options.min);
  const centre = options.max.clone().add(options.min).multiplyScalar(0.5);
  const uniforms = {
    uMin: { value: options.min },
    uMax: { value: options.max },
    uTime: { value: 0 },
    uLight: { value: options.light },
    uTarget: { value: options.target },
    uLightColour: { value: new Color("#7FB2FF") },
    uAmbient: { value: new Color("#0C1A30") },
    uDensity: { value: 0.5 },
    uCone: { value: 0.86 },
    uResolution: { value: new Vector2(1, 1) },
  };
  const material = new ShaderMaterial({
    uniforms,
    vertexShader: fogVertex,
    fragmentShader: fogFragment,
    side: BackSide,
    transparent: true,
    premultipliedAlpha: true,
    depthWrite: false,
  });
  const volume = new Mesh(new BoxGeometry(size.x, size.y, size.z), material);
  volume.position.copy(centre);
  volume.renderOrder = 5;

  // Dust turning slowly in the beam.
  const count = 90;
  const seeds = new Float32Array(count * 4);
  for (let i = 0; i < count * 4; i++) seeds[i] = Math.random();
  const dustGeometry = new BufferGeometry();
  dustGeometry.setAttribute("position", new BufferAttribute(new Float32Array(count * 3), 3));
  dustGeometry.setAttribute("seed", new BufferAttribute(seeds, 4));
  const dustMaterial = new ShaderMaterial({
    uniforms: {
      uTime: uniforms.uTime,
      uLight: uniforms.uLight,
      uTarget: uniforms.uTarget,
      uColour: uniforms.uLightColour,
      uStrength: { value: 1 },
      uScale: { value: 1 },
    },
    vertexShader: /* glsl */ `
      attribute vec4 seed;
      uniform float uTime;
      uniform vec3 uLight;
      uniform vec3 uTarget;
      uniform float uScale;
      varying float vGlow;
      void main() {
        // Somewhere along the beam, wandering as the air moves.
        vec3 axis = uTarget - uLight;
        vec3 side = normalize(cross(axis, vec3(0.0, 1.0, 0.0)));
        vec3 up = normalize(cross(side, axis));
        float along = 0.35 + seed.x * 0.75;
        float spread = along * 0.45;
        float t = uTime * (0.05 + seed.w * 0.08) + seed.y * 6.283;
        vec3 p = uLight + axis * along
          + side * (seed.z - 0.5) * 2.0 * spread + side * sin(t) * 0.15
          + up * (seed.y - 0.5) * 2.0 * spread + up * cos(t * 1.3) * 0.12;
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        vGlow = (0.35 + 0.65 * sin(uTime * (0.6 + seed.z) + seed.x * 20.0) * 0.5 + 0.5) * (1.0 - abs(seed.z - 0.5));
        gl_PointSize = (2.5 + seed.w * 3.0) * uScale * (6.0 / -view.z);
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColour;
      uniform float uStrength;
      varying float vGlow;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        gl_FragColor = vec4(mix(uColour, vec3(1.0), 0.4) * a * a * vGlow * uStrength * 0.22, 0.0);
      }`,
    transparent: true,
    blending: AdditiveBlending,
    // Light only: adds to what is behind without covering it.
    premultipliedAlpha: true,
    depthWrite: false,
  });
  const dust = new Points(dustGeometry, dustMaterial);
  dust.frustumCulled = false;
  dust.renderOrder = 6;

  scene.add(volume, dust);

  // The edge fade works in screen space: measure whichever buffer is being drawn, the page or the floor's mirror.
  volume.onBeforeRender = (renderer) => {
    const target = renderer.getRenderTarget();
    if (target) uniforms.uResolution.value.set(target.width, target.height);
    else renderer.getDrawingBufferSize(uniforms.uResolution.value);
  };

  return {
    tick: (time: number) => {
      uniforms.uTime.value = time;
    },
    setPixelRatio: (ratio: number) => {
      dustMaterial.uniforms.uScale.value = ratio;
    },
    theme: (dark: boolean) => {
      uniforms.uLightColour.value.set(dark ? "#7FB2FF" : "#FFFFFF");
      uniforms.uAmbient.value.set(dark ? "#06101E" : "#E8EEF5");
      uniforms.uDensity.value = dark ? 0.34 : 0.12;
      dustMaterial.uniforms.uStrength.value = dark ? 1 : 0;
    },
    dispose: () => {
      volume.geometry.dispose();
      material.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
    },
  };
}
