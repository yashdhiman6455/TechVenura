import { Color, HalfFloatType, WebGLRenderTarget, type Camera, type Scene, type WebGLRenderer } from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";

/*
 * Colour grading for the product scenes. The scene renders in linear HDR,
 * then one pass does what a colourist would: a filmic shoulder, teal shadows
 * and warm highlights, a gentle S-curve, a little film grain. The canvas is
 * transparent, so colour is graded straight (unpremultiplied) and re-multiplied
 * by alpha at the end, which keeps soft edges clean over the page.
 */

const GradeShader = {
  name: "Grade",
  uniforms: {
    tDiffuse: { value: null },
    uExposure: { value: 1.05 },
    uContrast: { value: 0.18 },
    uSaturation: { value: 1.06 },
    uShadows: { value: new Color("#0E6F7A") },
    uHighlights: { value: new Color("#FFB36B") },
    uSplit: { value: 0.05 },
    uGrain: { value: 0.018 },
    uTime: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uExposure;
    uniform float uContrast;
    uniform float uSaturation;
    uniform vec3 uShadows;
    uniform vec3 uHighlights;
    uniform float uSplit;
    uniform float uGrain;
    uniform float uTime;
    varying vec2 vUv;

    // Khronos PBR Neutral: keeps product colours true, rolls off highlights.
    vec3 neutral(vec3 color) {
      const float start = 0.76;
      const float desaturation = 0.15;
      float x = min(color.r, min(color.g, color.b));
      float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
      color -= offset;
      float peak = max(color.r, max(color.g, color.b));
      if (peak < start) return color;
      float d = 1.0 - start;
      float newPeak = 1.0 - d * d / (peak + d - start);
      color *= newPeak / peak;
      float g = 1.0 - 1.0 / (desaturation * (peak - newPeak) + 1.0);
      return mix(color, vec3(newPeak), g);
    }

    vec3 toSRGB(vec3 c) {
      c = max(c, 0.0);
      return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
    }

    void main() {
      vec4 texel = texture2D(tDiffuse, vUv);
      // Pure light with no coverage (dust, glints) is kept as it is.
      if (texel.a < 0.002) {
        gl_FragColor = vec4(toSRGB(neutral(texel.rgb * uExposure)), texel.a);
        return;
      }
      vec3 c = texel.rgb / texel.a;
      c = toSRGB(neutral(c * uExposure));

      const vec3 luma = vec3(0.2126, 0.7152, 0.0722);
      float l = dot(c, luma);
      // Split-tone: cool shadows, warm highlights, mids left alone.
      c += (uShadows - 0.5) * uSplit * (1.0 - smoothstep(0.0, 0.45, l));
      c += (uHighlights - 0.5) * uSplit * smoothstep(0.55, 1.0, l);
      // S-curve for depth.
      c = mix(c, c * c * (3.0 - 2.0 * c), uContrast);
      l = dot(c, luma);
      c = mix(vec3(l), c, uSaturation);
      // Fine grain that moves every frame, strongest in the mids.
      float n = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 91.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
      c += n * uGrain * (1.0 - abs(l - 0.5) * 1.4);

      gl_FragColor = vec4(clamp(c, 0.0, 1.0) * texel.a, texel.a);
    }`,
};

export function createGrading(renderer: WebGLRenderer, scene: Scene, camera: Camera) {
  const target = new WebGLRenderTarget(1, 1, {
    type: HalfFloatType,
    samples: renderer.capabilities.isWebGL2 ? 4 : 0,
  });
  const composer = new EffectComposer(renderer, target);
  const render = new RenderPass(scene, camera);
  render.clearAlpha = 0;
  composer.addPass(render);
  const grade = new ShaderPass(GradeShader);
  composer.addPass(grade);

  return {
    render: (time: number) => {
      grade.uniforms.uTime.value = time;
      composer.render();
    },
    setSize: (width: number, height: number) => {
      composer.setPixelRatio(renderer.getPixelRatio());
      composer.setSize(width, height);
    },
    theme: (dark: boolean) => {
      grade.uniforms.uExposure.value = dark ? 1.0 : 1.05;
      grade.uniforms.uContrast.value = dark ? 0.22 : 0.14;
      grade.uniforms.uSplit.value = dark ? 0.07 : 0.035;
      grade.uniforms.uGrain.value = dark ? 0.022 : 0.012;
    },
    dispose: () => {
      composer.dispose();
      target.dispose();
    },
  };
}
