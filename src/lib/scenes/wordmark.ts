import {
  CanvasTexture,
  EquirectangularReflectionMapping,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  Plane,
  PMREMGenerator,
  SRGBColorSpace,
  Vector3,
  type BufferGeometry,
} from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { createStage } from "@/lib/scenes/stage";
import { disposeTree, drawn } from "@/lib/scenes/studio";
import { outlines, starts, wordWidth } from "@/lib/scenes/wordmark-letters";

/** TECHVENURA in the site's own typeface, cut from one bar of satin metal. */

const DEPTH = 0.07;

/** A dark studio with one long soft light overhead: what the metal reflects. */
function drawStudio(g: CanvasRenderingContext2D, w: number, h: number) {
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#FFFFFF");
  sky.addColorStop(0.34, "#EEF2F7");
  sky.addColorStop(0.5, "#A9B4C3");
  sky.addColorStop(0.68, "#6B778A");
  sky.addColorStop(1, "#2A3446");
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);
  // Two upright lights. They cross the letters as the studio turns.
  for (const [x, width, strength] of [[0.7, 0.045, 0.85], [0.3, 0.05, 0.6]]) {
    const light = g.createLinearGradient((x - width) * w, 0, (x + width) * w, 0);
    light.addColorStop(0, "rgba(255,255,255,0)");
    light.addColorStop(0.5, `rgba(255,255,255,${strength})`);
    light.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = light;
    g.fillRect((x - width) * w, h * 0.12, width * 2 * w, h * 0.62);
  }
}

/** Bends the reflections as if the whole word were one gently curved bar. */
function curve(geometry: BufferGeometry, offset: number) {
  const position = geometry.getAttribute("position");
  const normal = geometry.getAttribute("normal");
  const bent = new Vector3();
  for (let i = 0; i < position.count; i++) {
    if (normal.getZ(i) < 0.9) continue;
    const across = (position.getX(i) + offset) / wordWidth - 0.5;
    bent.set(across * 0.7, (position.getY(i) - 0.5) * 0.5, 1).normalize();
    normal.setXYZ(i, bent.x, bent.y, bent.z);
  }
}

export function mountWordmark(canvas: HTMLCanvasElement, input: { word: string; play: () => boolean }) {
  return createStage(canvas, 7, ({ scene, camera, renderer }) => {
    renderer.toneMapping = NeutralToneMapping;
    const generator = new PMREMGenerator(renderer);
    const studio = drawn(1024, 512, drawStudio).texture as CanvasTexture;
    studio.mapping = EquirectangularReflectionMapping;
    studio.colorSpace = SRGBColorSpace;
    const environment = generator.fromEquirectangular(studio);
    scene.environment = environment.texture;
    studio.dispose();
    generator.dispose();

    const metal = new MeshPhysicalMaterial({
      color: "#E6EBF2",
      metalness: 1,
      roughness: 0.3,
      // Letters rise from behind this line.
      clippingPlanes: [new Plane(new Vector3(0, 1, 0), 0.52)],
    });
    renderer.localClippingEnabled = true;

    const all = new Group();
    scene.add(all);
    const loader = new SVGLoader();
    const letters = [...input.word].map((letter, index) => {
      const { paths } = loader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${outlines[letter]}"/></svg>`);
      const geometry = new ExtrudeGeometry(SVGLoader.createShapes(paths[0]), {
        depth: DEPTH,
        bevelSize: 0.012,
        bevelOffset: -0.012,
        bevelThickness: 0.014,
        bevelSegments: 4,
        curveSegments: 20,
      });
      curve(geometry, starts[index]);
      const body = new Mesh(geometry, metal);
      body.position.x = starts[index] - wordWidth / 2;
      all.add(body);
      return body;
    });

    let clock = 0;

    return {
      theme: () => {},
      resize: (aspect) => {
        // Fit the word to the width, whatever the screen.
        const half = Math.tan((camera.fov * Math.PI) / 360) * aspect;
        const distance = (wordWidth / 2 + 0.03) / half + DEPTH;
        camera.far = distance + 10;
        camera.position.set(0, 0, distance);
        camera.lookAt(0, 0, 0);
        // Long straight edges need finer pixels than the other scenes.
        renderer.setPixelRatio(2);
      },
      frame: ({ delta, time, pointer, still }) => {
        if (still) clock = 60;
        else if (input.play()) clock += delta;
        letters.forEach((letter, index) => {
          const t = Math.max(0, Math.min(1, (clock - index * 0.06) / 1.15));
          const left = (1 - t) ** 4;
          letter.visible = t > 0;
          letter.position.y = -0.5 - left * 1.12;
          letter.rotation.x = left * -0.7;
        });
        // The light glides across on arrival, then drifts and follows the pointer.
        const arrival = still ? 0 : 1.6 * Math.exp(-clock * 0.9);
        const drift = still ? 0 : Math.sin(time * 0.35) * 0.28;
        scene.environmentRotation.y = drift + arrival - pointer.x * 1.1;
        all.rotation.set(pointer.y * 0.04, pointer.x * 0.05, 0);
      },
      dispose: () => {
        environment.dispose();
        disposeTree(all);
      },
    };
  });
}
