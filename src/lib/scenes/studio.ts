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
  VSMShadowMap,
  type Material,
  type Scene,
  type WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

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

export function createStudio(scene: Scene, renderer: WebGLRenderer) {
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
  scene.add(key, rim, ground);

  return {
    key,
    theme: (dark: boolean) => {
      scene.environmentIntensity = dark ? 0.6 : 0.82;
      key.intensity = dark ? 2.1 : 2.9;
      rim.intensity = dark ? 3.2 : 1.2;
      shade.opacity = dark ? 0.55 : 0.2;
    },
    dispose: () => {
      environment.dispose();
      key.shadow.dispose();
      ground.geometry.dispose();
      shade.dispose();
    },
  };
}

export function disposeTree(root: Object3D) {
  root.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    node.geometry.dispose();
    const material = node.material as MeshPhysicalMaterial;
    [material.map, material.emissiveMap, material.roughnessMap, material.bumpMap].forEach((map) => map?.dispose());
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
    bevelSegments: 4,
    curveSegments: 16,
  });
  geometry.translate(0, 0, -d / 2 + edge);
  return geometry;
}

/** A flat rounded face whose texture fills it edge to edge. */
export function face(w: number, h: number, r: number) {
  const geometry = new ShapeGeometry(roundedRect(w, h, r), 12);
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

export const metal = (color: string, roughness = 0.32) =>
  new MeshPhysicalMaterial({ color, metalness: 1, roughness });
