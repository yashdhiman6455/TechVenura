import {
  BoxGeometry,
  CircleGeometry,
  CylinderGeometry,
  Group,
  InstancedMesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  RepeatWrapping,
  TorusGeometry,
  Vector2,
  type Texture,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { add, createStudio, disposeTree, drawn, face, handledGlass, metal, plate } from "@/lib/scenes/studio";
import { blasted, brushed } from "@/lib/scenes/surfaces";
import { createStage } from "@/lib/scenes/stage";

/**
 * One real object for each service, lit like a product photo: a laptop, two
 * phones, a tablet with its pencil, a processor on its board and a server rack.
 * Everything is built here, so there are no model files to download.
 */

/** `tilt` and `lift` float an object towards the viewer instead of standing it on the ground. */
type Model = { object: Group; turn: number; tilt?: number; lift?: number; animate?: (time: number) => void };
type Kit = {
  font: string;
  /** Loads a photo from the site and redraws when it arrives. */
  photo: (path: string, done: (image: HTMLImageElement) => void) => void;
};

/** A lit display behind glossy glass. */
const display = (map: Texture) =>
  handledGlass(new MeshPhysicalMaterial({
    color: "#000000",
    emissive: "#FFFFFF",
    emissiveMap: map,
    emissiveIntensity: 0.92,
    // Coated glass: a hint of reflection, never enough to wash the page out.
    roughness: 0.16,
    specularIntensity: 0.3,
    clearcoat: 0.12,
    clearcoatRoughness: 0.08,
  }));

const glassBlack = () =>
  handledGlass(new MeshPhysicalMaterial({ color: "#050608", roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 }));

/** Small parts repeated many times: one draw call for all of them. */
function scatter(
  parent: Group,
  geometry: ConstructorParameters<typeof InstancedMesh>[0],
  material: ConstructorParameters<typeof InstancedMesh>[1],
  spots: [number, number, number][],
  rotate?: [number, number, number],
) {
  const mesh = new InstancedMesh(geometry, material, spots.length);
  const place = new Object3D();
  if (rotate) place.rotation.set(...rotate);
  spots.forEach(([x, y, z], i) => {
    place.position.set(x, y, z);
    place.updateMatrix();
    mesh.setMatrixAt(i, place.matrix);
  });
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

const rubber = () => new MeshStandardMaterial({ color: "#0B0C0F", roughness: 0.9 });
const hole = () => new MeshStandardMaterial({ color: "#030405", roughness: 0.8 });

function pill(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string) {
  g.fillStyle = fill;
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
}

function text(g: CanvasRenderingContext2D, font: string, value: string, x: number, y: number, size: number, fill: string, weight = 600) {
  g.font = `${weight} ${size}px ${font}`;
  g.fillStyle = fill;
  g.fillText(value, x, y);
}

function cover(g: CanvasRenderingContext2D, image: HTMLImageElement, x: number, y: number, w: number, h: number, r: number) {
  const scale = Math.max(w / image.width, h / image.height);
  g.save();
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.clip();
  g.drawImage(
    image,
    x + (w - image.width * scale) / 2,
    y + (h - image.height * scale) / 2,
    image.width * scale,
    image.height * scale,
  );
  g.restore();
}

/* ---------- 1. Website: a laptop ---------- */

function laptop({ font, photo }: Kit): Model {
  const object = new Group();
  const aluminium = metal("#C9CDD3", 0.34);
  const dark = new MeshStandardMaterial({ color: "#15171B", roughness: 0.62 });

  const base = add(object, plate(3.3, 2.25, 0.11, 0.16, 0.02), aluminium, 0, 0.075, 0);
  base.rotation.x = -Math.PI / 2;
  const well = add(object, face(2.86, 1.02, 0.05), dark, 0, 0.1315, -0.36);
  well.rotation.x = -Math.PI / 2;

  const columns = 14;
  const rows = 5;
  const keys = new InstancedMesh(
    new RoundedBoxGeometry(0.17, 0.03, 0.165, 2, 0.012),
    new MeshStandardMaterial({ color: "#22252B", roughness: 0.5 }),
    columns * rows,
  );
  const place = new Object3D();
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const space = row === rows - 1 && column >= 4 && column <= 8;
      place.position.set((column - (columns - 1) / 2) * 0.2, 0.138, -0.36 + (row - 2) * 0.194);
      // One wide key stands in for the five under it.
      place.scale.setScalar(space && column !== 6 ? 0 : 1);
      if (space && column === 6) place.scale.x = 5.7;
      place.updateMatrix();
      keys.setMatrixAt(row * columns + column, place.matrix);
    }
  }
  keys.receiveShadow = true;
  object.add(keys);

  const pad = add(object, face(1.16, 0.7, 0.05), metal("#BFC3C9", 0.26), 0, 0.1315, 0.66);
  pad.rotation.x = -Math.PI / 2;

  const lid = new Group();
  lid.position.set(0, 0.13, -1.1);
  lid.rotation.x = -0.3;
  object.add(lid);
  add(lid, plate(3.3, 2.16, 0.07, 0.14, 0.015), aluminium, 0, 1.08, -0.03);
  add(lid, face(3.24, 2.1, 0.12), glassBlack(), 0, 1.08, 0.0065);

  // Feet, hinge, ports, speaker grilles and the camera: the details a close photo picks up.
  scatter(object, new CylinderGeometry(0.11, 0.12, 0.03, 32), rubber(), [
    [-1.35, 0.018, 0.85], [1.35, 0.018, 0.85], [-1.35, 0.018, -0.85], [1.35, 0.018, -0.85],
  ]);
  const hinge = add(object, new CylinderGeometry(0.05, 0.05, 2.5, 40), metal("#A9AEB5", 0.26, "brushed"), 0, 0.12, -1.1);
  hinge.rotation.z = Math.PI / 2;
  scatter(object, new RoundedBoxGeometry(0.03, 0.036, 0.13, 2, 0.012), hole(), [
    [-1.652, 0.075, -0.25], [-1.652, 0.075, -0.5], [1.652, 0.075, -0.35],
  ]);
  const grille: [number, number, number][] = [];
  for (const side of [-1, 1]) {
    for (let row = 0; row < 26; row++) {
      for (let column = 0; column < 3; column++) grille.push([side * (1.5 + column * 0.04), 0.1318, -0.86 + row * 0.04]);
    }
  }
  scatter(object, new CircleGeometry(0.011, 10), hole(), grille, [-Math.PI / 2, 0, 0]).castShadow = false;
  add(lid, new CircleGeometry(0.022, 24), new MeshPhysicalMaterial({ color: "#05070B", roughness: 0.1, clearcoat: 1 }), 0, 2.1, 0.0075).castShadow = false;

  const page = drawn(1440, 900, (g, w, h) => {
    g.fillStyle = "#F7FAFC";
    g.fillRect(0, 0, w, h);
    pill(g, 0, 0, w, 56, 0, "#E3EAF0");
    ["#FF5F57", "#FEBC2E", "#28C840"].forEach((colour, i) => pill(g, 26 + i * 28, 21, 15, 15, 8, colour));
    pill(g, 420, 13, 600, 31, 16, "#FFFFFF");
    text(g, font, "harbor.studio", 660, 35, 18, "#5B6B7E", 500);
    text(g, font, "Harbor", 80, 130, 32, "#07162B", 700);
    ["Projects", "Services", "About"].forEach((label, i) => text(g, font, label, 850 + i * 125, 128, 21, "#47586D", 500));
    pill(g, 1236, 98, 124, 46, 23, "#07162B");
    text(g, font, "Contact", 1262, 128, 20, "#FFFFFF");
    text(g, font, "Buildings that", 80, 310, 74, "#07162B");
    text(g, font, "work as hard", 80, 392, 74, "#07162B");
    text(g, font, "as you do.", 80, 474, 74, "#07162B");
    text(g, font, "Architecture and planning for", 80, 546, 25, "#47586D", 400);
    text(g, font, "growing companies.", 80, 580, 25, "#47586D", 400);
    pill(g, 80, 626, 216, 64, 32, "#1746D1");
    text(g, font, "See projects", 116, 666, 23, "#FFFFFF");
    pill(g, 690, 190, 670, 520, 24, "#23405F");
    [80, 520, 960].forEach((x) => pill(g, x, 760, 400, 190, 18, "#E3EAF0"));
  });
  const screen = display(page.texture);
  add(lid, face(3.1, 1.94, 0.04), screen, 0, 1.09, 0.009).castShadow = false;
  photo("/images/editorial/project-harbor.jpg", (image) => {
    cover(page.context, image, 690, 190, 670, 520, 24);
    page.texture.needsUpdate = true;
  });

  object.scale.setScalar(0.94);
  return { object, turn: -0.42 };
}

/* ---------- 2. Mobile: two phones ---------- */

function phones({ font, photo }: Kit): Model {
  const object = new Group();
  const frame = metal("#8E9299", 0.28);

  const body = () => {
    const phone = new Group();
    add(phone, plate(1.34, 2.78, 0.15, 0.22, 0.03), frame);
    add(phone, new BoxGeometry(0.02, 0.36, 0.06), frame, 0.672, 0.45, 0);
    add(phone, new BoxGeometry(0.02, 0.2, 0.06), frame, -0.672, 0.72, 0);
    add(phone, new BoxGeometry(0.02, 0.2, 0.06), frame, -0.672, 0.44, 0);
    // Speaker holes either side of the charging port, along the bottom edge.
    scatter(
      phone,
      new CylinderGeometry(0.014, 0.014, 0.04, 12),
      hole(),
      [-0.44, -0.38, -0.32, -0.26, 0.26, 0.32, 0.38, 0.44].map((x) => [x, -1.382, 0] as [number, number, number]),
    );
    add(phone, new RoundedBoxGeometry(0.2, 0.04, 0.055, 2, 0.02), hole(), 0, -1.38, 0);
    return phone;
  };

  const app = drawn(720, 1536, (g, w, h) => {
    g.fillStyle = "#F3F7FA";
    g.fillRect(0, 0, w, h);
    text(g, font, "9:41", 74, 78, 32, "#07162B");
    pill(g, 600, 54, 52, 25, 8, "#07162B");
    text(g, font, "Good morning", 52, 196, 32, "#5B6B7E", 500);
    text(g, font, "Today's tasks", 52, 256, 54, "#07162B", 700);
    pill(g, 52, 306, 616, 390, 40, "#23405F");
    pill(g, 52, 728, 296, 250, 36, "#1746D1");
    text(g, font, "Done", 90, 794, 30, "#D7E3FF", 500);
    text(g, font, "18", 90, 912, 96, "#FFFFFF", 700);
    pill(g, 372, 728, 296, 250, 36, "#0B8F86");
    text(g, font, "Left", 410, 794, 30, "#D2F5F0", 500);
    text(g, font, "4", 410, 912, 96, "#FFFFFF", 700);
    ["Check the site photos", "Send the invoice", "Call the supplier"].forEach((task, i) => {
      const y = 1010 + i * 116;
      pill(g, 52, y, 616, 98, 28, "#FFFFFF");
      pill(g, 82, y + 29, 40, 40, 20, i === 0 ? "#0B8F86" : "#DCE5EC");
      text(g, font, task, 148, y + 60, 30, "#07162B", 500);
    });
    pill(g, 52, 1384, 616, 98, 49, "#07162B");
    text(g, font, "Add a task", 284, 1444, 32, "#FFFFFF");
  });
  photo("/images/editorial/project-harbor.jpg", (image) => {
    cover(app.context, image, 52, 306, 616, 390, 40);
    app.texture.needsUpdate = true;
  });

  const front = body();
  add(front, face(1.3, 2.74, 0.2), glassBlack(), 0, 0, 0.0765);
  add(front, face(1.24, 2.67, 0.17), display(app.texture), 0, 0, 0.079).castShadow = false;
  add(front, face(0.34, 0.09, 0.045), glassBlack(), 0, 1.23, 0.081).castShadow = false;
  front.position.set(0.42, 1.42, 0.35);
  front.rotation.set(-0.09, -0.12, 0);
  object.add(front);

  const back = body();
  add(
    back,
    face(1.3, 2.74, 0.2),
    new MeshPhysicalMaterial({ color: "#1B3F94", roughness: 0.3, metalness: 0.45, clearcoat: 0.8, clearcoatRoughness: 0.22 }),
    0, 0, 0.0765,
  );
  add(back, plate(0.66, 0.68, 0.06, 0.17, 0.02), new MeshPhysicalMaterial({ color: "#17357A", roughness: 0.2, clearcoat: 1 }), -0.25, 0.97, 0.1);
  [[-0.4, 1.12], [-0.4, 0.82], [-0.1, 0.97]].forEach(([x, y]) => {
    const ring = add(back, new CylinderGeometry(0.125, 0.125, 0.07, 40), frame, x, y, 0.145);
    ring.rotation.x = Math.PI / 2;
    const lens = add(back, new CylinderGeometry(0.1, 0.1, 0.074, 40), new MeshPhysicalMaterial({ color: "#04060C", roughness: 0.04, clearcoat: 1 }), x, y, 0.146);
    lens.rotation.x = Math.PI / 2;
  });
  const flash = add(
    back,
    new CylinderGeometry(0.045, 0.045, 0.02, 32),
    new MeshPhysicalMaterial({ color: "#F3E6C8", roughness: 0.25, clearcoat: 1, emissive: "#FFE7B0", emissiveIntensity: 0.15 }),
    -0.08, 1.2, 0.135,
  );
  flash.rotation.x = Math.PI / 2;
  const mic = add(back, new CylinderGeometry(0.016, 0.016, 0.02, 16), hole(), -0.08, 0.74, 0.135);
  mic.rotation.x = Math.PI / 2;
  back.position.set(-0.72, 1.42, -0.42);
  back.rotation.set(-0.09, 0.3, 0);
  object.add(back);

  object.scale.setScalar(0.98);
  return { object, turn: -0.14 };
}

/* ---------- 3. Design: a tablet and pencil ---------- */

function tablet({ font, photo }: Kit): Model {
  const object = new Group();
  const slab = new Group();
  const aluminium = metal("#B9BDC4", 0.3);
  add(slab, plate(3.3, 2.4, 0.09, 0.16, 0.02), aluminium);
  add(slab, face(3.25, 2.35, 0.14), glassBlack(), 0, 0, 0.0465);

  const board = drawn(1440, 1024, (g, w, h) => {
    g.fillStyle = "#E9EEF2";
    g.fillRect(0, 0, w, h);
    pill(g, 0, 0, w, 64, 0, "#FFFFFF");
    text(g, font, "Booking app", 640, 41, 23, "#07162B");
    pill(g, 1310, 13, 104, 38, 10, "#1746D1");
    text(g, font, "Share", 1334, 39, 20, "#FFFFFF");
    pill(g, 0, 65, 230, h, 0, "#FFFFFF");
    text(g, font, "Layers", 28, 114, 21, "#07162B");
    ["Home", "Header", "Photo", "Title", "Price", "Button"].forEach((label, i) => {
      if (i === 5) pill(g, 14, 142 + i * 50, 202, 42, 8, "#DCE7FF");
      pill(g, 28 + (i ? 20 : 0), 154 + i * 50, 18, 18, 4, i === 5 ? "#1746D1" : "#A9B8C6");
      text(g, font, label, 58 + (i ? 20 : 0), 170 + i * 50, 19, "#33465C", 500);
    });
    pill(g, 1190, 65, 250, h, 0, "#FFFFFF");
    text(g, font, "Colour", 1218, 114, 21, "#07162B");
    ["#1746D1", "#0B8F86", "#07162B", "#F0B429"].forEach((colour, i) => pill(g, 1218 + i * 50, 136, 38, 38, 19, colour));
    text(g, font, "Text", 1218, 232, 21, "#07162B");
    pill(g, 1218, 252, 194, 42, 8, "#EEF2F6");
    text(g, font, "Heading, 32", 1234, 280, 18, "#33465C", 500);
    text(g, font, "Spacing", 1218, 346, 21, "#07162B");
    [0, 1, 2].forEach((i) => pill(g, 1218, 368 + i * 44, 194 - i * 44, 28, 6, "#D7E1EA"));
    [300, 750].forEach((x) => pill(g, x, 118, 390, 850, 34, "#FFFFFF"));
    pill(g, 324, 142, 342, 350, 24, "#23405F");
    text(g, font, "Lake house", 328, 556, 36, "#07162B", 700);
    text(g, font, "Two nights, four guests", 328, 598, 22, "#5B6B7E", 400);
    text(g, font, "₹12,400", 328, 662, 30, "#07162B", 700);
    pill(g, 328, 860, 334, 72, 36, "#1746D1");
    text(g, font, "Book now", 442, 905, 25, "#FFFFFF");
    text(g, font, "Your stay", 778, 196, 36, "#07162B", 700);
    for (let day = 0; day < 28; day++) {
      const chosen = day > 9 && day < 13;
      pill(g, 778 + (day % 7) * 49, 236 + Math.floor(day / 7) * 56, 42, 42, 21, chosen ? "#0B8F86" : "#EEF2F6");
    }
    [0, 1, 2].forEach((i) => pill(g, 778, 500 + i * 96, 334, 76, 18, "#EEF2F6"));
    pill(g, 778, 860, 334, 72, 36, "#07162B");
    text(g, font, "Confirm", 898, 905, 25, "#FFFFFF");
    g.strokeStyle = "#1746D1";
    g.lineWidth = 3;
    g.strokeRect(320, 852, 350, 88);
    [[320, 852], [670, 852], [320, 940], [670, 940]].forEach(([x, y]) => {
      g.fillStyle = "#FFFFFF";
      g.fillRect(x - 6, y - 6, 12, 12);
      g.strokeRect(x - 6, y - 6, 12, 12);
    });
  });
  photo("/images/editorial/project-harbor.jpg", (image) => {
    cover(board.context, image, 324, 142, 342, 350, 24);
    board.texture.needsUpdate = true;
  });
  add(slab, face(3.1, 2.2, 0.07), display(board.texture), 0, 0, 0.049).castShadow = false;

  const white = new MeshPhysicalMaterial({ color: "#F4F5F7", roughness: 0.35, clearcoat: 0.5 });
  const pencil = new Group();
  add(pencil, new CylinderGeometry(0.05, 0.05, 1.9, 32), white, 0, 1.17, 0);
  add(pencil, new CylinderGeometry(0.05, 0.012, 0.22, 32), white, 0, 0.11, 0);
  add(pencil, new CylinderGeometry(0.0505, 0.0505, 0.03, 32), metal("#A7ABB2"), 0, 1.92, 0);
  // Its tip rests on the button being drawn.
  pencil.position.set(-0.18, -0.86, 0.06);
  pencil.rotation.set(0.95, 0, -0.62);
  slab.add(pencil);

  slab.rotation.x = -0.98;
  slab.position.set(0, 0.76, 0.1);
  object.add(slab);
  // The folding stand behind it.
  const stand = add(object, plate(1.7, 1.12, 0.05, 0.08), metal("#5E646D", 0.4), 0, 0.5, -0.7);
  stand.rotation.x = 0.5;

  return { object, turn: -0.36 };
}

/* ---------- 4. AI: a processor on its board ---------- */

function processor({ font }: Kit): Model {
  const object = new Group();
  const size = 1024;

  // Copper tracks leave the socket in bundles and turn at 45 degrees, as on a real board.
  const tracks: [number, number][][] = [];
  for (let side = 0; side < 4; side++) {
    for (let i = 0; i < 16; i++) {
      const offset = (i - 7.5) * 17;
      const spread = offset * 1.75;
      const bend = Math.abs(spread - offset);
      const reach = 300 + ((i * 53) % 150);
      const line: [number, number][] = [[offset, 190], [offset, 235], [spread, 235 + bend], [spread, Math.max(reach, 250 + bend)]];
      tracks.push(line.map(([x, y]) => {
        const [a, b] = [[x, y], [-y, x], [-x, -y], [y, -x]][side];
        return [size / 2 + a, size / 2 + b];
      }));
    }
  }
  const strokeTracks = (g: CanvasRenderingContext2D, colour: string, width: number, dots: boolean) => {
    g.strokeStyle = colour;
    g.fillStyle = colour;
    g.lineWidth = width;
    g.lineJoin = "round";
    for (const line of tracks) {
      g.beginPath();
      line.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.stroke();
      if (!dots) continue;
      const [x, y] = line[line.length - 1];
      g.beginPath();
      g.arc(x, y, 6.5, 0, Math.PI * 2);
      g.fill();
    }
  };

  const colour = drawn(size, size, (g, w) => {
    g.fillStyle = "#0C2A3E";
    g.fillRect(0, 0, w, w);
    strokeTracks(g, "#1D5A70", 5, false);
    strokeTracks(g, "#C79A4B", 2.2, true);
    g.fillStyle = "#C9D6DE";
    g.font = `500 15px ${font}`;
    ["C12", "R7", "U3", "C28", "L4", "R19"].forEach((mark, i) => g.fillText(mark, 70 + ((i * 337) % 850), 60 + ((i * 421) % 900)));
  });
  const surface = drawn(size, size, (g, w) => {
    // Green is roughness, blue is metalness: only the copper is metal.
    g.fillStyle = "rgb(0,130,0)";
    g.fillRect(0, 0, w, w);
    strokeTracks(g, "rgb(0,70,255)", 2.2, true);
  });
  surface.texture.colorSpace = "";
  const glow = drawn(size, size, (g, w) => {
    g.fillStyle = "#000000";
    g.fillRect(0, 0, w, w);
  });

  const boardFace = new MeshPhysicalMaterial({
    map: colour.texture,
    roughnessMap: surface.texture,
    metalnessMap: surface.texture,
    metalness: 1,
    clearcoat: 0.5,
    clearcoatRoughness: 0.3,
    emissive: "#5FE6FF",
    emissiveMap: glow.texture,
    emissiveIntensity: 1.6,
  });
  const board = add(object, plate(3.3, 3.3, 0.09, 0.1), new MeshStandardMaterial({ color: "#0A2233", roughness: 0.6 }), 0, 0.12, 0);
  board.rotation.x = -Math.PI / 2;
  const top = add(object, face(3.28, 3.28, 0.09), boardFace, 0, 0.1665, 0);
  top.rotation.x = -Math.PI / 2;
  top.castShadow = false;

  // Socket, contacts, carrier and the brushed metal lid.
  add(object, new RoundedBoxGeometry(1.34, 0.07, 1.34, 3, 0.02), new MeshStandardMaterial({ color: "#101418", roughness: 0.55 }), 0, 0.2, 0);
  const contacts = new InstancedMesh(new BoxGeometry(0.024, 0.03, 0.09), metal("#D9AE5B", 0.25), 96);
  const place = new Object3D();
  for (let i = 0; i < 96; i++) {
    const side = Math.floor(i / 24);
    const along = ((i % 24) - 11.5) * 0.051;
    place.rotation.y = (side * Math.PI) / 2;
    place.position.set(side % 2 ? (side === 1 ? 0.7 : -0.7) : along, 0.18, side % 2 ? along : side ? -0.7 : 0.7);
    place.updateMatrix();
    contacts.setMatrixAt(i, place.matrix);
  }
  object.add(contacts);
  add(object, new RoundedBoxGeometry(1.2, 0.05, 1.2, 3, 0.015), new MeshStandardMaterial({ color: "#1F4A3C", roughness: 0.5 }), 0, 0.255, 0);
  add(object, new RoundedBoxGeometry(1.0, 0.1, 1.0, 5, 0.035), metal("#A3A8AF", 0.3), 0, 0.32, 0);
  const engraving = drawn(512, 512, (g, w) => {
    g.fillStyle = "#A3A8AF";
    g.fillRect(0, 0, w, w);
    for (let y = 0; y < w; y += 2) {
      g.fillStyle = `rgba(${y % 4 ? 255 : 70},${y % 4 ? 255 : 74},${y % 4 ? 255 : 82},${0.05 + ((y * 7) % 11) / 160})`;
      g.fillRect(0, y, w, 1);
    }
    g.textAlign = "center";
    text(g, font, "AI", w / 2, 300, 190, "#4A5058", 700);
    text(g, font, "TechVenura", w / 2, 368, 38, "#4A5058");
    pill(g, 38, 436, 26, 26, 13, "#4A5058");
  });
  const lid = add(
    object,
    face(0.94, 0.94, 0.03),
    new MeshPhysicalMaterial({
      map: engraving.texture,
      metalness: 0.92,
      roughness: 0.38,
      roughnessMap: brushed().roughness,
      normalMap: brushed().normal,
      normalScale: new Vector2(0.1, 0.1),
      anisotropy: 0.7,
    }),
    0, 0.3715, 0,
  );
  lid.rotation.x = -Math.PI / 2;

  // Plated mounting holes in the corners of the board.
  const corners: [number, number, number][] = [[-1.48, 0.168, -1.48], [1.48, 0.168, -1.48], [-1.48, 0.168, 1.48], [1.48, 0.168, 1.48]];
  scatter(object, new TorusGeometry(0.07, 0.022, 12, 40), metal("#D9AE5B", 0.22), corners, [Math.PI / 2, 0, 0]);
  scatter(object, new CircleGeometry(0.05, 24), hole(), corners.map(([x, , z]) => [x, 0.1672, z]), [-Math.PI / 2, 0, 0]).castShadow = false;

  // Memory chips, coils and the tiny parts around them.
  const resin = new MeshStandardMaterial({ color: "#14171B", roughness: 0.48 });
  const memory = drawn(256, 160, (g, w, h) => {
    g.fillStyle = "#14171B";
    g.fillRect(0, 0, w, h);
    text(g, font, "TV 8G", 26, 66, 34, "#8C959E", 500);
    text(g, font, "2611 K4", 26, 108, 26, "#6F7881", 500);
  });
  [[-1.22, -1.16], [1.22, -1.16], [-1.22, 1.16], [1.22, 1.16]].forEach(([x, z]) => {
    add(object, new RoundedBoxGeometry(0.6, 0.1, 0.4, 2, 0.015), resin, x, 0.215, z);
    const label = add(object, new PlaneGeometry(0.56, 0.36), new MeshStandardMaterial({ map: memory.texture, roughness: 0.5 }), x, 0.2665, z);
    label.rotation.x = -Math.PI / 2;
  });
  const caps = new InstancedMesh(new CylinderGeometry(0.075, 0.075, 0.17, 24), metal("#D5D9DE", 0.22), 8);
  for (let i = 0; i < 8; i++) {
    place.rotation.set(0, 0, 0);
    place.position.set((i % 4) * 0.19 - 0.285, 0.25, i < 4 ? -1.42 : 1.42);
    place.updateMatrix();
    caps.setMatrixAt(i, place.matrix);
  }
  const bits = new InstancedMesh(new BoxGeometry(0.09, 0.045, 0.05), metal("#B79D79", 0.45), 44);
  for (let i = 0; i < 44; i++) {
    const side = i % 4;
    const along = (Math.floor(i / 4) - 5) * 0.115;
    const out = 0.88 + (Math.floor(i / 4) % 2) * 0.09;
    place.rotation.y = side % 2 ? Math.PI / 2 : 0;
    place.position.set(side === 1 ? out : side === 3 ? -out : along, 0.185, side === 0 ? out : side === 2 ? -out : along);
    place.updateMatrix();
    bits.setMatrixAt(i, place.matrix);
  }
  [contacts, caps, bits].forEach((mesh) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
  });
  object.add(caps, bits);

  // Signals travel outwards along the copper.
  let lastTick = -1;
  const animate = (time: number) => {
    const tick = Math.floor(time * 24);
    if (tick === lastTick) return;
    lastTick = tick;
    const g = glow.context;
    g.fillStyle = "#000000";
    g.fillRect(0, 0, size, size);
    g.lineWidth = 3;
    g.lineCap = "round";
    g.strokeStyle = "#FFFFFF";
    tracks.forEach((line, i) => {
      if (i % 3) return;
      g.setLineDash([26, 520]);
      g.lineDashOffset = -((time * 150 + i * 97) % 546);
      g.beginPath();
      line.forEach(([x, y], n) => (n ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.stroke();
    });
    g.setLineDash([]);
    glow.texture.needsUpdate = true;
  };
  animate(0);

  object.scale.setScalar(0.86);
  return { object, turn: 0.62, tilt: 0.42, lift: 1.05, animate };
}

/* ---------- 5. Cloud: a server rack ---------- */

function rack(): Model {
  const object = new Group();
  // Powder-coated steel: the blasted grain reads as the coating's orange peel.
  const coated = (color: string, roughness: number) =>
    new MeshPhysicalMaterial({
      color,
      metalness: 0.8,
      roughness: roughness * 1.1,
      roughnessMap: blasted().roughness,
      normalMap: blasted().normal,
      normalScale: new Vector2(0.18, 0.18),
    });
  const steel = coated("#59616C", 0.44);
  const panel = coated("#808996", 0.4);
  const black = new MeshStandardMaterial({ color: "#090B0E", roughness: 0.7 });

  const vents = drawn(256, 128, (g, w, h) => {
    g.fillStyle = "#808996";
    g.fillRect(0, 0, w, h);
    g.fillStyle = "#07090C";
    for (let row = 0; row < 8; row++) {
      for (let column = 0; column < 15; column++) {
        g.beginPath();
        g.arc(column * 17 + 8 + (row % 2) * 8.5, row * 16 + 8, 5.6, 0, Math.PI * 2);
        g.fill();
      }
    }
  });
  vents.texture.wrapS = RepeatWrapping;
  const mesh = new MeshStandardMaterial({ map: vents.texture, metalness: 0.7, roughness: 0.45 });

  // Frame
  const width = 2.1;
  const depth = 1.7;
  const height = 3.1;
  add(object, new RoundedBoxGeometry(width, 0.09, depth, 2, 0.02), steel, 0, 0.1, 0);
  add(object, new RoundedBoxGeometry(width, 0.09, depth, 2, 0.02), steel, 0, height, 0);
  [-1, 1].forEach((side) => {
    add(object, new BoxGeometry(0.05, height - 0.1, depth - 0.02), steel, side * (width / 2 - 0.025), height / 2 + 0.05, 0);
    add(object, new BoxGeometry(0.12, height - 0.1, 0.04), panel, side * (width / 2 - 0.08), height / 2 + 0.05, depth / 2 - 0.01);
  });
  add(object, new BoxGeometry(width - 0.1, height - 0.1, 0.04), black, 0, height / 2 + 0.05, -depth / 2 + 0.04);

  // Square mounting holes up both front rails, and the screws that hold each unit.
  const holes: [number, number, number][] = [];
  for (let y = 0.22; y < height - 0.1; y += 0.0733) holes.push([-0.995, y, depth / 2 + 0.0105], [0.995, y, depth / 2 + 0.0105]);
  scatter(object, new BoxGeometry(0.026, 0.026, 0.01), hole(), holes).castShadow = false;
  const screws: [number, number, number][] = [];
  for (let i = 0; i < 6; i++) {
    const y = 0.42 + i * 0.46;
    for (const x of [-0.94, 0.94]) screws.push([x, y + 0.14, depth / 2 + 0.016], [x, y - 0.14, depth / 2 + 0.016]);
  }
  scatter(object, new CylinderGeometry(0.02, 0.02, 0.014, 20), metal("#C4C9D0", 0.3, "brushed"), screws, [Math.PI / 2, 0, 0]);

  const inner = width - 0.28;
  const unit = 0.44;
  const lamps: { material: MeshStandardMaterial; rate: number }[] = [];
  const handle = metal("#AEB4BC", 0.3);
  for (let i = 0; i < 6; i++) {
    const y = 0.42 + i * (unit + 0.02);
    const z = depth / 2 - 0.03;
    add(object, new BoxGeometry(inner, unit - 0.02, depth - 0.2), panel, 0, y, -0.03);
    [-1, 1].forEach((side) => add(object, new RoundedBoxGeometry(0.05, unit * 0.62, 0.09, 2, 0.02), handle, side * (inner / 2 - 0.05), y, z + 0.03));
    if (i % 3 === 2) {
      add(object, new PlaneGeometry(1.2, unit - 0.12), mesh, -0.16, y, z - 0.049);
    } else {
      for (let bay = 0; bay < 6; bay++) {
        add(object, new RoundedBoxGeometry(0.19, unit - 0.1, 0.05, 2, 0.012), steel, -0.7 + bay * 0.205, y, z - 0.03);
        add(object, new BoxGeometry(0.13, 0.02, 0.02), handle, -0.7 + bay * 0.205, y - 0.12, z);
      }
    }
    for (let lamp = 0; lamp < 3; lamp++) {
      const colour = lamp === 2 ? "#3F8CFF" : "#2BE3B4";
      const material = new MeshStandardMaterial({ color: "#0A0E12", emissive: colour, emissiveIntensity: 2.4 });
      add(object, new BoxGeometry(0.045, 0.045, 0.02), material, 0.61 + lamp * 0.075, y + 0.06, z - 0.045).castShadow = false;
      if (lamp) lamps.push({ material, rate: 2.2 + ((i * 7 + lamp * 5) % 9) * 0.8 });
    }
  }
  object.scale.setScalar(0.92);
  return {
    object,
    turn: 0.56,
    animate: (time) => {
      lamps.forEach(({ material, rate }, i) => {
        material.emissiveIntensity = Math.sin(time * rate + i * 1.7) > -0.25 ? 2.6 : 0.25;
      });
    },
  };
}

/** Same order as src/data/services.ts. */
const builders = [laptop, phones, tablet, processor, rack];

export function mountDevice(canvas: HTMLCanvasElement, input: { active: () => number }) {
  let refresh = () => {};

  const stage = createStage(canvas, 26, ({ scene, camera, renderer }) => {
    // The floor mirror and haze cost a second render and a raymarch: kept for larger screens.
    const rich = window.matchMedia("(min-width: 768px)").matches;
    const studio = createStudio(scene, renderer, { camera, wet: rich, haze: rich });

    const kit: Kit = {
      font: getComputedStyle(canvas).fontFamily || "sans-serif",
      photo: (path, done) => {
        const image = new Image();
        image.onload = () => {
          done(image);
          refresh();
        };
        image.src = `/_next/image?url=${encodeURIComponent(path)}&w=828&q=75`;
      },
    };

    const rig = new Group();
    const turntable = new Group();
    rig.add(turntable);
    scene.add(rig);
    const models: (Model | undefined)[] = [];
    const show = (index: number) => {
      // Each object is made the first time it is needed.
      const model = (models[index] ??= builders[index](kit));
      turntable.clear();
      turntable.add(model.object);
      return model;
    };

    let shown = -1;
    let model: Model;
    let presence = 0;
    let direction = 1;

    return {
      theme: studio.theme,
      render: studio.render,
      setSize: studio.setSize,
      resize: (aspect) => {
        const distance = 9.6 / Math.min(1, aspect * 0.95);
        camera.position.set(0, 1.35 + distance * 0.28, distance * 0.96);
        camera.lookAt(0, 1.28, 0);
      },
      frame: ({ delta, time, pointer, still }) => {
        const active = Math.max(0, Math.min(builders.length - 1, input.active()));
        if (shown < 0 || (still && active !== shown)) {
          shown = active;
          model = show(shown);
          presence = still ? 1 : presence;
        }
        // The old object turns away before the next one turns in.
        const leaving = active !== shown;
        if (leaving) {
          direction = Math.sign(active - shown);
          presence = Math.max(0, presence - delta * 4.2);
          if (presence === 0) {
            shown = active;
            model = show(shown);
          }
        } else {
          presence = Math.min(1, presence + delta * 1.5);
        }
        const eased = leaving ? presence * presence : 1 - (1 - presence) ** 4;
        turntable.scale.setScalar(Math.max(0.001, 0.72 + 0.28 * eased) * (eased < 0.02 ? 0.001 : 1));
        turntable.rotation.y =
          model.turn +
          (1 - eased) * (leaving ? -1.5 : 1.5) * direction +
          pointer.x * 0.45 +
          (still ? 0 : Math.sin(time * 0.45) * 0.09);
        rig.rotation.x = (model.tilt ?? 0) + pointer.y * 0.06;
        rig.position.y = (model.lift ?? 0) + (model.lift && !still ? Math.sin(time * 0.8) * 0.04 : 0);
        if (!still) model.animate?.(time);
      },
      dispose: () => {
        studio.dispose();
        models.forEach((item) => item && disposeTree(item.object));
      },
    };
  });

  refresh = () => stage?.refresh();
  return stage;
}
