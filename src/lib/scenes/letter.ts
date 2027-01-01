import {
  CanvasTexture,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Path,
  PlaneGeometry,
  Quaternion,
  RepeatWrapping,
  Shape,
  TorusGeometry,
  Vector2,
  Vector3,
  type BufferGeometry,
} from "three";
import { createStage } from "@/lib/scenes/stage";
import { add, createStudio, disposeTree, drawn, metal, plate } from "@/lib/scenes/studio";

/**
 * A desk seen from above. A sealed envelope opens, its letter slides out and
 * settles in front, and a fountain pen writes a project idea on it.
 *
 * Everything is laid out flat: x to the right, y away from the viewer, z up
 * from the desk.
 */

const ideas = ["an online store.", "a booking app.", "a faster website.", "less paperwork."];

const W = 3;
const H = 2;
const FLAP = 1.2;
const PAGE = { w: 2.72, h: 1.8, px: 1088, py: 720 };
const LINES = [210, 354, 498];
const LEFT = 102;
const SIZE = 120;

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * t * (t * (t * 6 - 15) + 10);
};
const mix = (from: number, to: number, t: number) => from + (to - from) * t;

/** Repeatable noise, so the scene looks the same on every visit. */
function random(seed: number) {
  let value = seed;
  return () => (value = (value * 16807) % 2147483647) / 2147483647;
}

/** Paper fibre as a bump map: fine grain with a few longer strands. */
function drawFibre(g: CanvasRenderingContext2D, w: number) {
  const next = random(7);
  const data = g.createImageData(w, w);
  for (let i = 0; i < data.data.length; i += 4) {
    const value = 112 + next() * 34;
    data.data.set([value, value, value, 255], i);
  }
  g.putImageData(data, 0, 0);
  for (let i = 0; i < 900; i++) {
    const x = next() * w;
    const y = next() * w;
    const angle = next() * Math.PI;
    const length = 5 + next() * 15;
    g.strokeStyle = `rgba(${next() > 0.5 ? "255,255,255" : "0,0,0"},0.13)`;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + Math.cos(angle) * length * 0.5 + 3, y + Math.sin(angle) * length * 0.5, x + Math.cos(angle) * length, y + Math.sin(angle) * length);
    g.stroke();
  }
}

/** The three folded sides of the envelope, as seen from the back. */
const sides = {
  left: () => {
    const shape = new Shape();
    shape.moveTo(-W / 2, H / 2 - 0.03);
    shape.lineTo(-W / 2, -H / 2);
    shape.lineTo(-0.16, -0.2);
    shape.quadraticCurveTo(-0.02, -0.07, -0.18, 0.03);
    shape.quadraticCurveTo(-0.95, 0.46, -W / 2, H / 2 - 0.03);
    return shape;
  },
  right: () => {
    const shape = new Shape();
    shape.moveTo(W / 2, H / 2 - 0.03);
    shape.quadraticCurveTo(0.95, 0.46, 0.18, 0.03);
    shape.quadraticCurveTo(0.02, -0.07, 0.16, -0.2);
    shape.lineTo(W / 2, -H / 2);
    shape.closePath();
    return shape;
  },
  bottom: () => {
    const shape = new Shape();
    shape.moveTo(-W / 2 + 0.02, -H / 2);
    shape.lineTo(W / 2 - 0.02, -H / 2);
    shape.quadraticCurveTo(0.85, -0.42, 0.24, -0.02);
    shape.quadraticCurveTo(0, 0.13, -0.24, -0.02);
    shape.quadraticCurveTo(-0.85, -0.42, -W / 2 + 0.02, -H / 2);
    return shape;
  },
};

function flapShape() {
  const shape = new Shape();
  shape.moveTo(-W / 2, 0);
  shape.quadraticCurveTo(-0.95, -0.6, -0.3, -FLAP + 0.13);
  shape.quadraticCurveTo(0, -FLAP - 0.09, 0.3, -FLAP + 0.13);
  shape.quadraticCurveTo(0.95, -0.6, W / 2, 0);
  shape.closePath();
  return shape;
}

/** A thin sheet with softly pressed edges. */
const sheetOf = (shape: Shape, depth = 0.006) =>
  new ExtrudeGeometry(shape, { depth, bevelSize: 0.006, bevelThickness: 0.004, bevelSegments: 3, curveSegments: 40 });

/** Wax poured by hand: never quite round, and thicker at the rim. */
function waxGeometry() {
  const next = random(19);
  const phases = [next() * 6, next() * 6, next() * 6];
  const outline: Vector2[] = [];
  for (let i = 0; i < 90; i++) {
    const a = (i / 90) * Math.PI * 2;
    const r = 0.262 + Math.sin(a * 2 + phases[0]) * 0.007 + Math.sin(a * 5 + phases[1]) * 0.006 + Math.sin(a * 8 + phases[2]) * 0.005;
    outline.push(new Vector2(Math.cos(a) * r, Math.sin(a) * r));
  }
  const shape = new Shape(outline);
  const pressed = new Path();
  pressed.absarc(0, 0, 0.195, 0, Math.PI * 2, true);
  shape.holes.push(pressed);
  return new ExtrudeGeometry(shape, { depth: 0.012, bevelSize: 0.024, bevelThickness: 0.024, bevelSegments: 8, curveSegments: 60 });
}

function dropletShape(size: number) {
  const shape = new Shape();
  shape.moveTo(0, 0.68 * size);
  shape.bezierCurveTo(0, 0.68 * size, -0.4 * size, 0.27 * size, -0.4 * size, 0);
  shape.absarc(0, 0, 0.4 * size, Math.PI, Math.PI * 2, false);
  shape.bezierCurveTo(0.4 * size, 0.27 * size, 0, 0.68 * size, 0, 0.68 * size);
  return shape;
}

/** Fold lines from being in the envelope, and one corner that will not lie flat. */
function pageHeight(x: number, y: number) {
  const across = x / PAGE.w + 0.5;
  const down = 0.5 - y / PAGE.h;
  const third = Math.abs(((down * 3 + 0.5) % 1) - 0.5) * 2;
  const crease = third * 0.022;
  const corner = Math.max(0, across + down - 1.5);
  const far = Math.max(0, 1 - across + (1 - down) - 1.62);
  return crease + corner * corner * 0.85 + far * far * 0.5;
}

function bend(geometry: BufferGeometry, height: (x: number, y: number) => number) {
  const position = geometry.getAttribute("position");
  for (let i = 0; i < position.count; i++) {
    position.setZ(i, position.getZ(i) + height(position.getX(i), position.getY(i)));
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** A fountain pen with its tip at the origin, pointing up. */
function buildPen() {
  const pen = new Group();
  const lacquer = new MeshPhysicalMaterial({ color: "#0B1C44", roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.04 });
  const resin = new MeshPhysicalMaterial({ color: "#07090E", roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.1 });
  const gold = metal("#E0BC78", 0.16);
  const turn = (points: [number, number][], material: MeshPhysicalMaterial | MeshStandardMaterial) => {
    const part = add(pen, new LatheGeometry(points.map(([r, y]) => new Vector2(r, y)), 56), material);
    return part;
  };

  // Nib: a slit gold leaf over the black feed.
  const leaf = new Shape();
  leaf.moveTo(0, 0);
  leaf.quadraticCurveTo(-0.018, 0.07, -0.05, 0.15);
  leaf.quadraticCurveTo(-0.057, 0.2, -0.044, 0.29);
  leaf.lineTo(0.044, 0.29);
  leaf.quadraticCurveTo(0.057, 0.2, 0.05, 0.15);
  leaf.quadraticCurveTo(0.018, 0.07, 0, 0);
  const breather = new Path();
  breather.absarc(0, 0.155, 0.011, 0, Math.PI * 2, true);
  leaf.holes.push(breather);
  const nib = new ExtrudeGeometry(leaf, { depth: 0.004, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 2, curveSegments: 24 });
  bend(nib, (x) => -x * x * 9);
  add(pen, nib, gold, 0, 0, 0.018);
  const slit = add(pen, plate(0.004, 0.13, 0.002, 0.001, 0.0005), resin, 0, 0.082, 0.026);
  slit.castShadow = false;
  turn([[0.002, 0.04], [0.02, 0.11], [0.032, 0.2], [0.034, 0.3]], resin);

  turn([[0, 0.262], [0.046, 0.262], [0.052, 0.27], [0.05, 0.3], [0.052, 0.42], [0.06, 0.56], [0.064, 0.62]], resin);
  turn([[0.064, 0.62], [0.071, 0.625], [0.071, 0.645], [0.066, 0.65]], gold);
  turn([[0.068, 0.65], [0.077, 0.72], [0.081, 0.9], [0.08, 1.08]], lacquer);
  // The cap, posted on the end of the barrel.
  turn([[0.08, 1.08], [0.092, 1.082], [0.094, 1.1], [0.094, 1.125], [0.09, 1.13]], gold);
  turn([[0.09, 1.13], [0.091, 1.15], [0.091, 1.155]], lacquer);
  turn([[0.091, 1.155], [0.095, 1.158], [0.095, 1.168], [0.091, 1.171]], gold);
  turn([[0.091, 1.171], [0.09, 1.4], [0.083, 1.68], [0.076, 1.76]], lacquer);
  turn([[0.076, 1.76], [0.078, 1.765], [0.078, 1.785], [0.07, 1.79]], gold);
  turn([[0.068, 1.79], [0.062, 1.83], [0.045, 1.862], [0.02, 1.876], [0, 1.878]], lacquer);
  const clip = add(pen, plate(0.03, 0.46, 0.012, 0.014, 0.004), gold, 0, 1.53, 0.108);
  clip.rotation.x = 0.035;
  const ball = add(pen, new CylinderGeometry(0.02, 0.02, 0.026, 24), gold, 0, 1.315, 0.104);
  ball.rotation.x = Math.PI / 2;
  add(pen, plate(0.03, 0.02, 0.05, 0.006, 0.003), gold, 0, 1.75, 0.09);
  return pen;
}

export function mountLetter(canvas: HTMLCanvasElement, input: { font: string }) {
  let refresh = () => {};

  const stage = createStage(canvas, 24, ({ scene, camera, renderer }) => {
    const studio = createStudio(scene, renderer, { camera });
    // Low light from a window behind the desk, so every fold throws a shadow.
    const { key } = studio;
    key.position.set(-5, 4.6, -3.2);
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.radius = 4;
    key.shadow.blurSamples = 10;
    key.shadow.normalBias = 0.008;
    key.shadow.bias = -0.0003;
    Object.assign(key.shadow.camera, { left: -3.6, right: 3.6, top: 3.4, bottom: -3.4, near: 1, far: 15 });

    const fibre = drawn(512, 512, drawFibre).texture as CanvasTexture;
    fibre.colorSpace = "";
    fibre.wrapS = fibre.wrapT = RepeatWrapping;
    fibre.repeat.set(1.1, 1.1);

    const finest = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    /** Coloured stock, with the soft shading that layered paper really has. */
    const stock = (color: string, lay: (g: CanvasRenderingContext2D, w: number, h: number) => void) => {
      const { texture } = drawn(1024, 683, (g, w, h) => {
        g.fillStyle = color;
        g.fillRect(0, 0, w, h);
        const next = random(31);
        for (let i = 0; i < 2600; i++) {
          g.fillStyle = `rgba(${next() > 0.5 ? "255,255,255" : "0,0,20"},${0.012 + next() * 0.022})`;
          g.fillRect(next() * w, next() * h, 1 + next() * 26, 1 + next() * 2);
        }
        lay(g, w, h);
      });
      // Extruded shapes carry their own x and y as texture coordinates.
      texture.wrapS = texture.wrapT = RepeatWrapping;
      texture.repeat.set(1 / W, 1 / H);
      texture.offset.set(0.5, 0.5);
      texture.anisotropy = finest;
      return new MeshStandardMaterial({ map: texture, roughness: 0.78, bumpMap: fibre, bumpScale: 0.9 });
    };
    const px = (x: number) => (x / W + 0.5) * 1024;
    const py = (y: number) => (0.5 - y / H) * 683;
    const trace = (g: CanvasRenderingContext2D, shape: Shape) => {
      g.beginPath();
      shape.getPoints(40).forEach((point, index) => (index ? g.lineTo(px(point.x), py(point.y)) : g.moveTo(px(point.x), py(point.y))));
      g.closePath();
    };
    /** The dark line where one sheet lies on another. */
    const contact = (g: CanvasRenderingContext2D, shape: Shape, strength: number, reach: number, dy = 0) => {
      g.save();
      g.shadowColor = `rgba(3,8,28,${strength})`;
      g.shadowBlur = reach;
      g.shadowOffsetY = dy;
      g.fillStyle = "#102A6E";
      for (let i = 0; i < 2; i++) {
        trace(g, shape);
        g.fill();
      }
      g.restore();
    };

    const rig = new Group();
    rig.rotation.x = -Math.PI / 2;
    scene.add(rig);

    // ---------- Envelope
    const envelope = new Group();
    rig.add(envelope);
    const lining = drawn(1024, 683, (g, w, h) => {
      g.fillStyle = "#0A5753";
      g.fillRect(0, 0, w, h);
      g.lineWidth = 2.4;
      for (let row = -2; row < 26; row++) {
        g.strokeStyle = row % 3 ? "rgba(160,240,226,0.2)" : "rgba(190,250,240,0.42)";
        g.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const y = row * 29 + Math.sin(x / 74 + row * 0.42) * 15 + Math.sin(x / 31 + row) * 3;
          if (x) g.lineTo(x, y);
          else g.moveTo(x, y);
        }
        g.stroke();
      }
      const depth = g.createLinearGradient(0, 0, 0, h);
      depth.addColorStop(0, "rgba(0,14,22,0)");
      depth.addColorStop(0.55, "rgba(0,14,22,0.6)");
      g.fillStyle = depth;
      g.fillRect(0, 0, w, h);
    }).texture;
    lining.wrapS = lining.wrapT = RepeatWrapping;
    lining.anisotropy = finest;
    const inside = new MeshStandardMaterial({ map: lining, roughness: 0.7, bumpMap: fibre, bumpScale: 0.5 });
    const back = add(envelope, plate(W, H, 0.01, 0.035, 0.004), inside, 0, 0, 0.012);
    lining.repeat.set(1 / W, 1 / H);
    lining.offset.set(0.5, 0.5);
    back.castShadow = true;

    const closedFlap = flapShape();
    const lowered = new Shape(closedFlap.getPoints(40).map((point) => new Vector2(point.x, point.y + H / 2)));
    const sideStock = stock("#1A3C94", (g) => {
      contact(g, lowered, 0.5, 34, 8);
      contact(g, sides.bottom(), 0.85, 26, -3);
    });
    add(envelope, sheetOf(sides.left()), sideStock, 0, 0, 0.03);
    add(envelope, sheetOf(sides.right()), sideStock, 0, 0, 0.031);
    const bottomStock = stock("#1D43A3", (g, w, h) => {
      contact(g, lowered, 0.6, 30, 9);
      // Glue line and the pressed fold along the edge.
      const fold = g.createLinearGradient(0, h, 0, h - 36);
      fold.addColorStop(0, "rgba(2,8,30,0.35)");
      fold.addColorStop(0.35, "rgba(255,255,255,0.10)");
      fold.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = fold;
      g.fillRect(0, h - 36, w, 36);
    });
    add(envelope, bend(sheetOf(sides.bottom()), (x, y) => 0.012 * Math.max(0, y + 1)), bottomStock, 0, 0, 0.043);

    const flap = new Group();
    flap.position.set(0, H / 2 + 0.008, 0.044);
    envelope.add(flap);
    const flapStock = stock("#2049AF", (g, w, h) => {
      // Here the hinge sits at the middle of the texture.
      const fold = g.createLinearGradient(0, h / 2, 0, h / 2 + 46);
      fold.addColorStop(0, "rgba(2,8,30,0.4)");
      fold.addColorStop(0.3, "rgba(255,255,255,0.13)");
      fold.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = fold;
      g.fillRect(0, h / 2, w, 46);
      // The dent the seal leaves.
      const dent = g.createRadialGradient(px(0), py(-0.93), 60, px(0), py(-0.93), 132);
      dent.addColorStop(0, "rgba(2,8,30,0.55)");
      dent.addColorStop(1, "rgba(2,8,30,0)");
      g.fillStyle = dent;
      g.fillRect(0, 0, w, h);
    });
    const flapLining = inside.clone();
    flapLining.map = lining.clone();
    flapLining.map.offset.set(0.5, 1);
    add(flap, sheetOf(flapShape(), 0.002), flapLining, 0, 0, 0.004);
    add(flap, sheetOf(flapShape(), 0.004), flapStock, 0, 0, 0.012);

    const wax = new MeshPhysicalMaterial({
      color: "#075049",
      roughness: 0.3,
      clearcoat: 0.55,
      clearcoatRoughness: 0.22,
      sheen: 0.25,
      sheenColor: "#5FE3D2",
      bumpMap: fibre,
      bumpScale: 0.35,
    });
    const seal = new Group();
    seal.position.set(0, -0.93, 0.034);
    seal.rotation.z = 0.1;
    flap.add(seal);
    add(seal, waxGeometry(), wax, 0, 0, 0.012);
    add(seal, new CylinderGeometry(0.21, 0.21, 0.02, 64), wax, 0, 0, 0.012).rotation.x = Math.PI / 2;
    add(seal, new TorusGeometry(0.178, 0.005, 12, 80), wax, 0, 0, 0.023);
    const emblem = { depth: 0.02, bevelSize: 0.008, bevelThickness: 0.014, bevelSegments: 5, curveSegments: 30 };
    const drop = dropletShape(0.275);
    const notch = new Path();
    notch.moveTo(-0.073, 0.044);
    notch.quadraticCurveTo(-0.029, 0.039, 0, -0.058);
    notch.quadraticCurveTo(0.029, 0.039, 0.073, 0.044);
    notch.quadraticCurveTo(0.039, 0.081, 0, 0.016);
    notch.quadraticCurveTo(-0.039, 0.081, -0.073, 0.044);
    drop.holes.push(notch);
    add(seal, new ExtrudeGeometry(drop, emblem), wax, 0, -0.035, 0.02);

    // ---------- Letter
    const page = drawn(PAGE.px, PAGE.py, () => {});
    page.texture.anisotropy = finest;
    const g = page.context;
    const blank = drawn(PAGE.px, PAGE.py, (b, w, h) => {
      b.fillStyle = "#EFEAE0";
      b.fillRect(0, 0, w, h);
      const next = random(53);
      for (let i = 0; i < 1500; i++) {
        b.fillStyle = `rgba(120,96,60,${next() * 0.05})`;
        b.fillRect(next() * w, next() * h, 1 + next() * 9, 1);
      }
      // Worn fold lines.
      [h / 3, (h * 2) / 3].forEach((y) => {
        const fold = b.createLinearGradient(0, y - 15, 0, y + 15);
        fold.addColorStop(0, "rgba(90,74,50,0)");
        fold.addColorStop(0.46, "rgba(90,74,50,0.12)");
        fold.addColorStop(0.5, "rgba(255,255,255,0.75)");
        fold.addColorStop(0.56, "rgba(90,74,50,0.07)");
        fold.addColorStop(1, "rgba(90,74,50,0)");
        b.fillStyle = fold;
        b.fillRect(0, y - 15, w, 30);
      });
    }).context.canvas;
    const font = `600 ${SIZE}px ${input.font}`;
    const measure = (text: string) => {
      g.font = font;
      return g.measureText(text).width;
    };
    let written = "";
    let inkedAt = 0;
    /** Ink up to `reach` pixels along each line. */
    const write = (lines: string[], reach: number[], fade: number) => {
      const state = `${lines[2]}|${reach.map(Math.round).join()}|${fade.toFixed(2)}`;
      // Thirty strokes a second look the same as sixty and cost half as much.
      const now = performance.now();
      if (state === written || (written && now - inkedAt < 30)) return;
      inkedAt = now;
      written = state;
      g.globalAlpha = 1;
      g.drawImage(blank, 0, 0);
      g.font = font;
      lines.forEach((line, index) => {
        if (reach[index] <= 0) return;
        g.save();
        g.beginPath();
        g.rect(LEFT - 20, LINES[index] - SIZE, reach[index] + 30, SIZE * 1.5);
        g.clip();
        g.globalAlpha = (index === 2 ? fade : 1) * 0.94;
        g.fillStyle = "#152C6B";
        g.fillText(line, LEFT, LINES[index]);
        // Ink pools a little, so strokes are darker at their heart.
        g.globalAlpha *= 0.5;
        g.fillStyle = "#0A1840";
        g.fillText(line, LEFT + 0.8, LINES[index] + 0.8);
        g.restore();
      });
      page.texture.needsUpdate = true;
    };

    const letter = new Group();
    rig.add(letter);
    const paper = new MeshStandardMaterial({ map: page.texture, roughness: 0.92, bumpMap: fibre, bumpScale: 0.6, side: DoubleSide });
    const sheet = add(letter, bend(new PlaneGeometry(PAGE.w, PAGE.h, 68, 48), pageHeight), paper);
    sheet.receiveShadow = true;

    const pen = buildPen();
    rig.add(pen);

    // The soft darkness right where things touch the desk.
    const pool = drawn(384, 288, (c, w, h) => {
      c.shadowColor = "rgba(2,6,16,1)";
      c.shadowBlur = 44;
      // Drawn off to the side, so only the blurred shadow itself lands here.
      c.shadowOffsetX = w * 2;
      c.fillRect(56 - w * 2, 56, w - 112, h - 112);
    }).texture;
    let poolStrength = 0.5;
    const pools = [envelope, letter].map((owner) => {
      const shadow = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: pool, transparent: true, depthWrite: false }));
      shadow.scale.set(W * 1.42, H * 1.64, 1);
      shadow.renderOrder = -1;
      rig.add(shadow);
      return { owner, shadow };
    });

    // ---------- Movement
    const up = new Vector3(0, 1, 0);
    const writing = new Quaternion().setFromUnitVectors(up, new Vector3(0.62, -0.3, 0.72).normalize());
    const resting = new Quaternion().setFromUnitVectors(up, new Vector3(0.2, 0.98, 0.012).normalize());
    const tip = new Vector3(2.4, -0.6, 1.2);
    const goal = new Vector3();
    let clock = 0;
    let idea = 0;
    let begun = 0;
    let lie = 0;

    document.fonts.load(font, "Hello").then(
      () => {
        written = "";
        refresh();
      },
      () => {},
    );

    return {
      render: studio.render,
      setSize: studio.setSize,
      theme: (dark) => {
        studio.theme(dark);
        // Dimmer than the product models: paper loses its texture in bright light.
        scene.environmentIntensity = dark ? 0.34 : 0.46;
        key.intensity = dark ? 2.1 : 2.15;
        poolStrength = dark ? 0.75 : 0.34;
        paper.color.set(dark ? "#FFF3DE" : "#FFFFFF");
      },
      resize: (aspect) => {
        const distance = 9.2 / Math.min(1, aspect * 0.78);
        // Looking down at the desk from a chair.
        const tilt = 0.96;
        camera.position.set(0, Math.sin(tilt) * distance, Math.cos(tilt) * distance);
        camera.lookAt(0, 0, -0.12);
      },
      frame: ({ delta, time, pointer, still }) => {
        clock = still ? 60 : clock + delta * 1.12;
        const open = smooth((clock - 0.5) / 1.1) * (1 - smooth((clock - 2.7) / 1.1));
        const slide = smooth((clock - 1.25) / 1.15);
        const settle = smooth((clock - 2.25) / 1.35);

        // The envelope moves back as the letter comes forward.
        envelope.position.set(mix(0, 0.34, settle), mix(-0.72, 0.74, settle), 0);
        envelope.rotation.z = mix(0.05, -0.13, settle);
        flap.rotation.x = -0.012 - open * (Math.PI + 0.02);

        const turn = envelope.rotation.z;
        const out = slide * 1.74;
        const inX = envelope.position.x - Math.sin(turn) * out;
        const inY = mix(-0.72, 0.74, settle) + Math.cos(turn) * out - 0.04;
        letter.position.set(
          mix(inX, -0.3, settle),
          mix(inY, -0.68, settle),
          mix(0.006, 0.092, settle) + slide * 0.13 * (1 - settle) + Math.sin(settle * Math.PI) * 0.95,
        );
        letter.rotation.set(
          slide * (1 - settle) * 0.07 + Math.sin(settle * Math.PI) * 0.28,
          Math.sin(settle * Math.PI) * -0.12,
          mix(turn, 0.075, settle),
        );
        // Flat while it is in the envelope, relaxed once it is out.
        letter.scale.z = mix(0.12, 1, slide * 0.4 + settle * 0.6);

        // Two lines once, then one idea after another.
        const lines = ["Hello TechVenura,", "I'd like to build", ideas[idea]];
        const widths = lines.map(measure);
        const speed = 496;
        const first = widths[0] / speed;
        const second = widths[1] / speed;
        const third = widths[2] / speed;
        const pause = 0.28;
        const at = clock - 4.15;
        const introduction = first + second + pause * 2;
        const elapsed = at - introduction - begun;
        const reach: number[] = [clamp(at / first) * widths[0], clamp((at - first - pause) / second) * widths[1], clamp(elapsed / third) * widths[2]];
        let fade = 1;
        const gone = elapsed - third - 2.9;
        if (!still && gone > 0) {
          fade = 1 - clamp(gone / 0.6);
          if (gone > 0.7) {
            idea = (idea + 1) % ideas.length;
            begun = at - introduction + 0.35;
            reach[2] = 0;
          }
        }
        // Slanted letters lean past their measured width, so let the last one finish.
        widths.forEach((width, index) => {
          if (reach[index] >= width - 1) reach[index] = width + 30;
        });
        if (still) reach.splice(0, 3, ...widths.map((width) => width + 30));
        write(lines, reach, fade);

        const line = at < first + pause * 0.5 ? 0 : at < introduction - pause * 0.5 ? 1 : 2;
        const local = [at, at - first - pause, elapsed][line];
        const busy = !still && local > -0.45 && local < [first, second, third][line] + 0.05;
        const inking = busy && local > 0;
        // Out of the way between ideas: laid down on the right of the page.
        lie += ((busy || (at < introduction && at > -1) ? 0 : 1) - lie) * (still ? 1 : 1 - Math.exp(-delta * 4.2));
        if (at < -1 && !still) lie = 0;
        const stroke = inking ? Math.sin(clock * 19) : 0;
        const x = (LEFT + reach[line] + (inking ? Math.cos(clock * 19) * 5.6 : 0)) / PAGE.px - 0.5;
        const y = 0.5 - (LINES[line] - 27 + stroke * 21) / PAGE.py;
        goal.set(x * PAGE.w, y * PAGE.h, 0);
        goal.z = pageHeight(goal.x, goal.y) + (inking ? 0.004 : 0.1);
        if (at < -0.55 && !still) goal.set(1.9, 0.1, 1.5);
        goal.lerp(new Vector3(0.88, -0.62, 0.125), lie);
        goal.z += Math.sin(lie * Math.PI) * 0.28;
        goal.applyAxisAngle(new Vector3(0, 0, 1), 0.075).add(new Vector3(-0.3, -0.68, 0.092));
        tip.lerp(goal, still ? 1 : 1 - Math.exp(-delta * (inking ? 26 : 6)));
        pen.position.copy(tip);
        pen.quaternion.copy(writing).slerp(resting, smooth(lie));
        const arrival = smooth((clock - 3.2) / 0.7);
        pen.visible = arrival > 0;
        pen.position.x += (1 - arrival) * 2.4;
        pen.position.z += (1 - arrival) * 1.1;

        pools.forEach(({ owner, shadow }) => {
          shadow.position.set(owner.position.x + 0.05, owner.position.y - 0.07, 0.003);
          shadow.rotation.z = owner.rotation.z;
          (shadow.material as MeshBasicMaterial).opacity = poolStrength * Math.max(0, 1 - owner.position.z * 1.2);
        });

        rig.rotation.set(-Math.PI / 2 + pointer.y * 0.07, 0, -pointer.x * 0.2 + (still ? 0 : Math.sin(time * 0.35) * 0.018));
      },
      dispose: () => {
        studio.dispose();
        disposeTree(rig);
      },
    };
  });

  refresh = () => stage?.refresh();
  return stage;
}
