import { PerspectiveCamera, Scene, WebGLRenderer } from "three";

export type Frame = {
  /** Seconds since the last frame. */
  delta: number;
  /** Seconds of visible running time. */
  time: number;
  /** Pointer relative to the canvas centre, eased, roughly -1 to 1. */
  pointer: { x: number; y: number };
  /** How fast the pointer is moving nearby, eased, 0 to 1. */
  stir: number;
  /** True when the visitor prefers reduced motion: settle at once, no drift. */
  still: boolean;
};

export type SceneParts = {
  scene: Scene;
  camera: PerspectiveCamera;
  renderer: WebGLRenderer;
};

type Build = (parts: SceneParts) => {
  frame: (frame: Frame) => void;
  theme: (dark: boolean) => void;
  resize?: (aspect: number) => void;
  /** CSS pixel size of the canvas, for post-processing buffers. */
  setSize?: (width: number, height: number) => void;
  /** Draws the frame instead of a plain render, e.g. through a grading pass. */
  render?: (time: number) => void;
  dispose?: () => void;
};

export type Stage = { refresh: () => void; dispose: () => void };

/** Shared lifecycle for the small 3D scenes. Returns null without WebGL. */
export function createStage(canvas: HTMLCanvasElement, fov: number, build: Build): Stage | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  } catch {
    return null;
  }
  const scene = new Scene();
  const camera = new PerspectiveCamera(fov, 1, 0.1, 60);
  const parts = build({ scene, camera, renderer });

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const target = { x: 0, y: 0 };
  const pointer = { x: 0, y: 0 };
  let stirTarget = 0;
  let stir = 0;
  let time = 0;
  let last = 0;
  let request = 0;
  let visible = false;

  const render = (delta: number) => {
    const still = motion.matches;
    const ease = 1 - Math.exp(-delta * 5);
    pointer.x += (target.x - pointer.x) * ease;
    pointer.y += (target.y - pointer.y) * ease;
    stirTarget *= Math.exp(-delta * 2.5);
    stir += (stirTarget - stir) * ease;
    if (!still) time += delta;
    parts.frame({ delta, time, pointer: still ? { x: 0, y: 0 } : pointer, stir: still ? 0 : stir, still });
    if (parts.render) parts.render(time);
    else renderer.render(scene, camera);
  };

  const loop = (stamp: number) => {
    render(Math.min(0.05, (stamp - last) / 1000 || 0));
    last = stamp;
    request = requestAnimationFrame(loop);
  };

  const sync = () => {
    cancelAnimationFrame(request);
    if (motion.matches) {
      render(0);
    } else if (visible) {
      last = performance.now();
      request = requestAnimationFrame(loop);
    }
  };

  const resize = () => {
    const width = Math.max(1, canvas.clientWidth);
    const height = Math.max(1, canvas.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width < 400 ? 1.5 : 1.75));
    renderer.setSize(width, height, false);
    parts.setSize?.(width, height);
    camera.aspect = width / height;
    parts.resize?.(camera.aspect);
    camera.updateProjectionMatrix();
    render(0);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !visible) return;
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
    target.x = Math.max(-1, Math.min(1, x));
    target.y = Math.max(-1, Math.min(1, y));
    if (Math.hypot(x, y) < 0.7) {
      stirTarget = Math.min(1, stirTarget + Math.hypot(event.movementX, event.movementY) / 260);
    }
  };

  // The canvas may sit inside a section that is always dark, so ask the element.
  const readTheme = () => parts.theme(getComputedStyle(canvas).colorScheme.includes("dark"));
  const themeObserver = new MutationObserver(() => {
    readTheme();
    render(0);
  });
  const sizeObserver = new ResizeObserver(resize);
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    sync();
  });

  readTheme();
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  sizeObserver.observe(canvas);
  viewObserver.observe(canvas);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  motion.addEventListener("change", sync);

  return {
    refresh: () => {
      if (motion.matches) render(0);
    },
    dispose: () => {
      cancelAnimationFrame(request);
      themeObserver.disconnect();
      sizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      motion.removeEventListener("change", sync);
      parts.dispose?.();
      renderer.dispose();
    },
  };
}
