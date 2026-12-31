"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * The TechVenura "current": five strands (one per service) that run left to
 * right and merge into a single stream. Drawn in one WebGL fragment shader, in
 * colours read from the theme tokens, so it follows light and dark mode.
 *
 * It only renders while on screen, caps its pixel ratio, and draws one still
 * frame for visitors who prefer reduced motion.
 */

const VERTEX = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAGMENT = `
precision highp float;
uniform vec2 uSize;
uniform float uScale;
uniform float uTime;
uniform float uIntro;
uniform float uStart;
uniform float uMerge;
uniform float uActive;
uniform float uFocus;
uniform vec3 uPointer;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uGlow;

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y * uScale - gl_FragCoord.y) / uScale;
  float s = (px.x - uStart) / (uSize.x - uStart);
  if (s < 0.0) { gl_FragColor = vec4(0.0); return; }

  float centre = uSize.y * 0.5;
  float merged = smoothstep(0.04, uMerge, s);
  float loose = 1.0 - merged;
  float edge = smoothstep(0.0, 0.3, s);
  float head = 1.0 - smoothstep(uIntro - 0.12, uIntro, s);
  vec3 colour = vec3(0.0);
  float alpha = 0.0;

  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float home = uSize.y * (fi + 0.5) / 5.0;
    float base = mix(home, centre, merged);
    vec3 tint = mix(uColorA, uColorB, clamp(fi / 4.0 * loose + s * merged * 0.9, 0.0, 1.0));
    float lit = mix(1.0, abs(uActive - fi) < 0.5 ? 1.7 : 0.28, uFocus * (1.0 - merged * 0.55));
    float packet = pow(0.5 + 0.5 * sin(s * 9.0 - uTime * 1.15 + fi * 2.1), 14.0);

    for (int j = 0; j < 5; j++) {
      float fj = float(j);
      float main = j == 0 ? 1.0 : 0.0;
      float phase = fi * 1.7 + fj * 0.9;
      float sway = sin(s * (3.2 + fj * 0.55) - uTime * (0.34 + fj * 0.035) + phase)
                 + 0.5 * sin(s * 7.4 - uTime * 0.52 + phase * 1.9);
      float amplitude = edge * mix(uSize.y * (0.018 + fj * 0.012), uSize.y * (0.035 + fj * 0.022), merged);
      float y = base + sway * amplitude;

      vec2 away = vec2(px.x - uPointer.x, y - uPointer.y);
      y += uPointer.z * 34.0 * exp(-dot(away, away) / 16000.0) * clamp(away.y / 24.0, -1.0, 1.0);

      float d = abs(px.y - y);
      float width = mix(0.35, 0.95 + packet * 0.9, main);
      float core = 1.0 - smoothstep(width, width + 1.1, d);
      float strength = mix(0.30 - fj * 0.035, 0.85 + packet * 0.15, main) * lit;
      float a = core * strength + main * uGlow * lit * (0.6 + packet) * exp(-d * d / 190.0);
      a = clamp(a, 0.0, 1.0);
      colour = mix(colour, tint, a / max(alpha + a - alpha * a, 0.0001));
      alpha = alpha + a - alpha * a;
    }
  }

  alpha *= smoothstep(0.0, 0.05, s) * head;
  gl_FragColor = vec4(colour * alpha, alpha);
}`;

function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.trim().replace("#", ""), 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

type CurrentFieldProps = {
  className?: string;
  /** Pixels kept clear on the left, for labels. */
  start?: number;
  /** Where along the width (0 to 1) the strands finish merging. */
  merge?: number;
  /** Index of the strand to bring forward. */
  active?: number | null;
  /** Live scroll progress, 0 to 1. Pulls the merge point towards the left. */
  progress?: { get: () => number };
};

export function CurrentField({
  className,
  start = 0,
  merge = 0.72,
  active = null,
  progress,
}: CurrentFieldProps) {
  const redraw = React.useRef<(() => void) | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const live = React.useRef({ start, merge, active, progress });

  React.useEffect(() => {
    live.current = { start, merge, active, progress };
  }, [start, merge, active, progress]);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
    if (!canvas || !gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      size: uniform("uSize"),
      scale: uniform("uScale"),
      time: uniform("uTime"),
      intro: uniform("uIntro"),
      start: uniform("uStart"),
      merge: uniform("uMerge"),
      active: uniform("uActive"),
      focus: uniform("uFocus"),
      pointer: uniform("uPointer"),
      colorA: uniform("uColorA"),
      colorB: uniform("uColorB"),
      glow: uniform("uGlow"),
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, power: 0, on: false };
    let still = motionQuery.matches;
    let width = 1;
    let height = 1;
    let scale = 1;
    let frame = 0;
    let visible = false;
    let last = 0;
    let time = 4;
    let intro = 0;
    let focus = 0;
    let shownActive = 0;

    const readColours = () => {
      const styles = getComputedStyle(canvas);
      gl.uniform3fv(u.colorA, hexToRgb(styles.getPropertyValue("--strand-a")));
      gl.uniform3fv(u.colorB, hexToRgb(styles.getPropertyValue("--strand-b")));
      gl.uniform1f(u.glow, styles.colorScheme.includes("dark") ? 0.2 : 0.09);
    };

    const draw = () => {
      const now = live.current;
      const scrolled = still ? 0 : (now.progress?.get() ?? 0);
      gl.uniform2f(u.size, width, height);
      gl.uniform1f(u.scale, scale);
      gl.uniform1f(u.time, time);
      gl.uniform1f(u.intro, still ? 1.2 : intro * 1.2);
      gl.uniform1f(u.start, now.start);
      gl.uniform1f(u.merge, Math.max(0.16, now.merge - scrolled * 0.5));
      gl.uniform1f(u.active, shownActive);
      gl.uniform1f(u.focus, focus);
      gl.uniform3f(u.pointer, pointer.x, pointer.y, pointer.power);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (stamp: number) => {
      const delta = Math.min(0.05, (stamp - last) / 1000 || 0);
      last = stamp;
      time += delta;
      intro = Math.min(1, intro + delta / 1.9);
      const ease = 1 - Math.exp(-delta * 7);
      const target = live.current.active;
      if (target !== null) shownActive = target;
      focus += ((target === null ? 0 : 1) - focus) * ease;
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
      pointer.power += ((pointer.on ? 1 : 0) - pointer.power) * ease;
      draw();
      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (still) {
        draw();
      } else if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      scale = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !visible) return;
      const rect = canvas.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
      const inside = pointer.ty > -40 && pointer.ty < rect.height + 40;
      if (inside && !pointer.on && pointer.power < 0.05) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.on = inside;
    };
    redraw.current = () => {
      if (still) draw();
    };
    const onMotionChange = () => {
      still = motionQuery.matches;
      sync();
    };

    readColours();
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      sync();
    });
    viewObserver.observe(canvas);
    const themeObserver = new MutationObserver(() => {
      readColours();
      draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      redraw.current = null;
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      motionQuery.removeEventListener("change", onMotionChange);
      gl.deleteProgram(program);
    };
  }, []);

  // With reduced motion nothing is looping, so repaint when the start point is measured.
  React.useEffect(() => redraw.current?.(), [start]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none block size-full", className)}
    />
  );
}
