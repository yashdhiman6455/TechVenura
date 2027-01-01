import {
  CanvasTexture,
  DirectionalLight,
  ExtrudeGeometry,
  Mesh,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  Object3D,
  PlaneGeometry,
  PMREMGenerator,
  ShadowMaterial,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  Vector2,
  Vector3,
  VSMShadowMap,
  type Camera,
  type Material,
  type Scene,
  type WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createHaze, createWetFloor } from "@/lib/scenes/atmosphere";
import { createGrading } from "@/lib/scenes/grading";
import { blasted, brushed, smudged } from "@/lib/scenes/surfaces";

/** The photo studio shared by the realistic scenes: light, ground, and basic parts. */

/** Reflections of a softly lit room. Returns what has to be cleaned up. */
export function lightRoom(scene: Scene, renderer: WebGLRenderer) {
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  const generator = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = generator.fromScene(room, 0.04);
  scene.environment = environment.texture;
  room.dispose();
  generator.dispose();
  return environment;
}

type StudioOptions = {
  /** Grade the picture through a post-processing pass seen by this camera. */
  camera?: Camera;
  /** A wet floor that mirrors the product in its puddles. */
  wet?: boolean;
  /** Haze and dust lit by a beam from behind. */
  haze?: boolean;
};

export function createStudio(scene: Scene, renderer: WebGLRenderer, options: StudioOptions = {}) {
  const environment = lightRoom(scene, renderer);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = VSMShadowMap;

  const key = new DirectionalLight("#FFF6EA", 2.4);
  key.position.set(-3.2, 6.5, 4.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 9;
  key.shadow.blurSamples = 20;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -3.4, right: 3.4, top: 3.8, bottom: -3, near: 1, far: 16 });
  const rim = new DirectionalLight("#8FB8FF", 1.2);
  rim.position.set(4.5, 3, -3.5);

  const shade = new ShadowMaterial({ opacity: 0.2 });
  const ground = new Mesh(new PlaneGeometry(14, 14), shade);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  ground.position.y = 0.001;
  scene.add(key, rim, ground);

  const wet = options.wet ? createWetFloor(scene, 6.5) : null;
  const haze = options.haze
    ? createHaze(scene, {
        // Larger than the frame, so its walls never show; the shader shapes it instead.
        min: new Vector3(-9, 0, -8),
        max: new Vector3(9, 7.5, 5),
        // The beam comes from behind, where the rim light is, so the haze glows towards the camera.
        light: new Vector3(5.2, 5.6, -4.6),
        target: new Vector3(-0.4, 0.9, 0.6),
      })
    : null;
  const grading = options.camera ? createGrading(renderer, scene, options.camera) : null;
  const size = new Vector2();

  return {
    key,
    /** Draws the frame, graded when a camera was given. */
    render: grading
      ? (time: number) => {
          wet?.tick(time);
          haze?.tick(time);
          grading.render(time);
        }
      : undefined,
    setSize: (width: number, height: number) => {
      renderer.getDrawingBufferSize(size);
      wet?.setSize(size.x, size.y);
      haze?.setPixelRatio(renderer.getPixelRatio());
      grading?.setSize(width, height);
    },
    theme: (dark: boolean) => {
      scene.environmentIntensity = dark ? 0.6 : 0.82;
      key.intensity = dark ? 2.1 : 2.9;
      rim.intensity = dark ? 3.2 : 1.2;
      shade.opacity = dark ? 0.55 : 0.2;
      wet?.theme(dark);
      haze?.theme(dark);
      grading?.theme(dark);
    },
    dispose: () => {
      environment.dispose();
      key.shadow.dispose();
      ground.geometry.dispose();
      shade.dispose();
      wet?.dispose();
      haze?.dispose();
      grading?.dispose();
    },
  };
}

export function disposeTree(root: Object3D) {
  root.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    node.geometry.dispose();
    const material = node.material as MeshPhysicalMaterial;
    [
      material.map,
      material.emissiveMap,
      material.roughnessMap,
      material.metalnessMap,
      material.normalMap,
      material.bumpMap,
      material.clearcoatRoughnessMap,
    ].forEach((map) => map?.dispose());
    material.dispose();
  });
}

/* ---------- Shapes ---------- */

export function roundedRect(w: number, h: number, r: number) {
  const x = w / 2;
  const y = h / 2;
  const shape = new Shape();
  shape.moveTo(-x + r, -y);
  shape.lineTo(x - r, -y);
  shape.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(x, y - r);
  shape.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  shape.lineTo(-x + r, y);
  shape.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(-x, -y + r);
  shape.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  return shape;
}

/** A thin plate with rounded corners and a fine machined edge, facing +z. */
export function plate(w: number, h: number, d: number, r: number, edge = 0.012) {
  const geometry = new ExtrudeGeometry(roundedRect(w - edge * 2, h - edge * 2, r - edge), {
    depth: d - edge * 2,
    bevelSize: edge,
    bevelThickness: edge,
    bevelSegments: 7,
    curveSegments: 28,
  });
  geometry.translate(0, 0, -d / 2 + edge);
  return geometry;
}

/** A flat rounded face whose texture fills it edge to edge. */
export function face(w: number, h: number, r: number) {
  const geometry = new ShapeGeometry(roundedRect(w, h, r), 20);
  const uv = geometry.attributes.uv;
  const position = geometry.attributes.position;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, position.getX(i) / w + 0.5, position.getY(i) / h + 0.5);
  }
  return geometry;
}

export function add(parent: Object3D, geometry: ConstructorParameters<typeof Mesh>[0], material: Material, x = 0, y = 0, z = 0) {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/* ---------- Surfaces ---------- */

export type Draw = (g: CanvasRenderingContext2D, w: number, h: number) => void;

export function drawn(w: number, h: number, draw: Draw) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const context = canvas.getContext("2d")!;
  draw(context, w, h);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return { texture, context };
}

/**
 * Metal with a real finish: "blasted" is the fine even grain of a laptop
 * shell, "brushed" has hairline streaks that stretch highlights sideways.
 */
export const metal = (color: string, roughness = 0.32, finish: "blasted" | "brushed" = "blasted") => {
  const maps = finish === "brushed" ? brushed() : blasted();
  return new MeshPhysicalMaterial({
    color,
    metalness: 1,
    // The maps vary roughness between about 80% and 100% of this.
    roughness: roughness * 1.12,
    roughnessMap: maps.roughness,
    normalMap: maps.normal,
    normalScale: new Vector2(finish === "brushed" ? 0.12 : 0.08, finish === "brushed" ? 0.12 : 0.08),
    anisotropy: finish === "brushed" ? 0.75 : 0,
  });
};

/** Glass that has been touched: clean in the middle, faint prints and a wipe. */
export const handledGlass = (material: MeshPhysicalMaterial) => {
  material.roughnessMap = smudged();
  material.clearcoatRoughnessMap = smudged();
  // Base roughness scales the map: clean glass stays near the old value.
  material.roughness = Math.min(1, material.roughness / 0.22);
  material.clearcoatRoughness = Math.min(1, material.clearcoatRoughness / 0.22 + 0.15);
  return material;
};
