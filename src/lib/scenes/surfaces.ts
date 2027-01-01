import { CanvasTexture, NoColorSpace, RepeatWrapping, type Texture } from "three";

/*
 * Physically based surface maps, drawn in code so nothing has to download:
 * bead-blasted grain, brushed streaks and fingerprint smudges. Each is made
 * once and shared. A disposed texture is simply uploaded again when reused.
 */

type Maps = { roughness: Texture; normal: Texture };

const SIZE = 512;

/** Value noise that repeats every `period` cells, so the maps tile without seams. */
function noise(seed: number, period = 64) {
  const grid = 64;
  const values = new Float32Array(grid * grid);
  let s = seed;
  for (let i = 0; i < values.length; i++) {
    s = (s * 16807) % 2147483647;
    values[i] = s / 2147483647;
  }
  return (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const fx = x - xi;
    const fy = y - yi;
    const wrap = (n: number) => ((n % period) + period) % period;
    const at = (a: number, b: number) => values[wrap(b) * grid + wrap(a)];
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const top = at(xi, yi) + (at(xi + 1, yi) - at(xi, yi)) * sx;
    const bottom = at(xi, yi + 1) + (at(xi + 1, yi + 1) - at(xi, yi + 1)) * sx;
    return top + (bottom - top) * sy;
  };
}

function texture(data: Uint8ClampedArray) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const context = canvas.getContext("2d")!;
  context.putImageData(new ImageData(data as Uint8ClampedArray<ArrayBuffer>, SIZE, SIZE), 0, 0);
  const result = new CanvasTexture(canvas);
  result.colorSpace = NoColorSpace;
  result.wrapS = result.wrapT = RepeatWrapping;
  result.anisotropy = 8;
  return result;
}

/** Height field to a tangent-space normal map, wrapping at the edges. */
function normalFrom(height: Float32Array, strength: number) {
  const data = new Uint8ClampedArray(SIZE * SIZE * 4);
  const at = (x: number, y: number) => height[((y + SIZE) % SIZE) * SIZE + ((x + SIZE) % SIZE)];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
      const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
      const length = Math.hypot(dx, dy, 1);
      const i = (y * SIZE + x) * 4;
      data[i] = (-dx / length) * 127.5 + 127.5;
      data[i + 1] = (dy / length) * 127.5 + 127.5;
      data[i + 2] = (1 / length) * 127.5 + 127.5;
      data[i + 3] = 255;
    }
  }
  return texture(data);
}

/** Greyscale 0–1 into the green channel, which is where three reads roughness. */
function roughnessFrom(values: Float32Array) {
  const data = new Uint8ClampedArray(SIZE * SIZE * 4);
  for (let i = 0; i < values.length; i++) {
    const v = Math.max(0, Math.min(1, values[i])) * 255;
    data[i * 4] = data[i * 4 + 1] = data[i * 4 + 2] = v;
    data[i * 4 + 3] = 255;
  }
  return texture(data);
}

const cache = new Map<string, Maps | Texture>();
function once<T extends Maps | Texture>(key: string, make: () => T): T {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key) as T;
}

/** Bead-blasted aluminium: a fine, even grain with a slight cloudiness. */
export const blasted = () =>
  once("blasted", () => {
    const fine = noise(7);
    const cloud = noise(19, 8);
    const height = new Float32Array(SIZE * SIZE);
    const rough = new Float32Array(SIZE * SIZE);
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const i = y * SIZE + x;
        // Period 64 on a 512 map, so the grain tiles.
        height[i] = fine(x / 2, y / 2) * 0.7 + fine(x / 1, y / 1 + 31) * 0.3;
        rough[i] = 0.82 + cloud(x / 64, y / 64) * 0.18 + (fine(x, y) - 0.5) * 0.08;
      }
    }
    return { normal: normalFrom(height, 0.9), roughness: roughnessFrom(rough) };
  });

/** Brushed metal: long streaks along one direction, for anisotropic highlights. */
export const brushed = () =>
  once("brushed", () => {
    const streak = noise(41);
    const cloud = noise(3, 8);
    const height = new Float32Array(SIZE * SIZE);
    const rough = new Float32Array(SIZE * SIZE);
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const i = y * SIZE + x;
        // Stretched 64x along x: hair-thin lines across the surface.
        const line = streak(x / 8, y) * 0.6 + streak(x / 8 + 17, y) * 0.4;
        height[i] = line;
        rough[i] = 0.78 + line * 0.22 + (cloud(x / 64, y / 64) - 0.5) * 0.1;
      }
    }
    return { normal: normalFrom(height, 1.6), roughness: roughnessFrom(rough) };
  });

/** Glass that has been handled: faint prints and a wipe across an otherwise clean face. */
export const smudged = () =>
  once("smudged", () => {
    const blot = noise(77);
    const ridge = noise(13);
    const values = new Float32Array(SIZE * SIZE);
    const prints = [
      [0.22, 0.7, 0.07],
      [0.31, 0.62, 0.06],
      [0.74, 0.28, 0.08],
      [0.66, 0.36, 0.05],
      [0.52, 0.82, 0.06],
    ];
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const u = x / SIZE;
        const v = y / SIZE;
        let print = 0;
        for (const [px, py, r] of prints) {
          const d = Math.hypot(u - px, (v - py) * 0.8) / r;
          if (d < 1) {
            // Whorls: concentric ridges, broken up.
            const rings = 0.5 + 0.5 * Math.sin(d * 48 + ridge(x / 3, y / 3) * 4);
            print = Math.max(print, (1 - d * d) * rings);
          }
        }
        const wipe = Math.max(0, 1 - Math.abs(v - 0.45 - (u - 0.5) * 0.35) * 9) * blot(x / 48, y / 48);
        values[y * SIZE + x] = 0.22 + Math.min(1, print * 0.32 + wipe * 0.4) * 0.78;
      }
    }
    return roughnessFrom(values);
  });
