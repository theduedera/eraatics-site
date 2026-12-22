import { createFormation } from "./formation.js";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
const pi = Math.PI;
export function studio(canvas) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(29, 1, 0.05, 420);
  const room = new RoomEnvironment(),
    pm = new T.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(room, 0.04).texture;
  room.dispose();
  pm.dispose();
  renderer.toneMapping = T.ACESFilmicToneMapping;
  function group(parent, x = 0, y = 0, z = 0) {
    let g = new T.Group();
    parent.add(g);
    g.position.set(x, y, z);
    return g;
  }
  const mat = (color, metalness = 0.65, roughness = 0.33) =>
    new T.MeshStandardMaterial({ color, metalness, roughness });
  const ceramic = mat(0xd4d5d5, 0.52, 0.29),
    alloy = mat(0x98999c, 0.94, 0.28),
    dark = mat(0x202125, 0.8, 0.32),
    rubber = mat(0x090a0b, 0.16, 0.54),
    black = mat(0x030405, 0.42, 0.18),
    chrome = mat(0xb5b7bd, 1, 0.19),
    orange = mat(0xff5209, 0.35, 0.29),
    lit = new T.MeshBasicMaterial({ color: 0xffffff }),
    led = new T.MeshBasicMaterial({ color: 0xff5a14 });
  let cache = new Map();
  function mesh(p, geo, m, x, y, z) {
    const a = new T.Mesh(geo, m);
    p.add(a);
    a.position.set(x, y, z);
    return a;
  }
  function geometry(k, fn) {
    if (!cache.has(k)) cache.set(k, fn());
    return cache.get(k);
  }
  function box(p, m, x, y, z, w, h, d, r = 0.02) {
    return mesh(
      p,
      geometry(
        [w, h, d, r].join(),
        () => new RoundedBoxGeometry(w, h, d, r > 0.18 ? 7 : 2, r),
      ),
      m,
      x,
      y,
      z,
    );
  }
  function disk(p, m, x, y, z, r, h, axis = "z", s = 56) {
    let a = mesh(
      p,
      geometry([r, h, s].join(), () => new T.CylinderGeometry(r, r, h, s)),
      m,
      x,
      y,
      z,
    );
    if (axis === "z") a.rotation.x = pi / 2;
    if (axis === "x") a.rotation.z = pi / 2;
    return a;
  }
  function ring(p, m, x, y, z, r, b, axis = "z", arc = pi * 2) {
    const a = mesh(
      p,
      geometry("t" + [r, b, arc], () => new T.TorusGeometry(r, b, 8, 80, arc)),
      m,
      x,
      y,
      z,
    );
    if (axis === "x") a.rotation.y = pi / 2;
    if (axis === "y") a.rotation.x = pi / 2;
    return a;
  }
  function label(p, txt, x, y, z, w, color = "#151619") {
    let c = document.createElement("canvas");
    c.width = 768;
    c.height = 128;
    let ctx = c.getContext("2d");
    ctx.fillStyle = color;
    ctx.font = "bold 95px Arial";
    ctx.textAlign = "center";
    ctx.fillText(txt, 384, 99, 760);
    return mesh(
      p,
      new T.PlaneGeometry(w, w / 6),
      new T.MeshBasicMaterial({
        map: new T.CanvasTexture(c),
        transparent: true,
        depthWrite: false,
      }),
      x,
      y,
      z,
    );
  }
  const bot = group(scene),
    head = group(bot),
    face = group(head),
    shell = group(head),
    brain = group(head),
    neck = group(bot),
    body = group(bot, 0, -2.25),
    arms = [],
    eyes = [];
  box(shell, ceramic, 0, 0, -0.33, 3.17, 2.21, 1.84, 0.61);
  box(shell, rubber, 0, 0, 0.14, 3.21, 2.22, 1.32, 0.59);
  box(shell, alloy, 0, 0, 0.22, 3.23, 2.24, 1.29, 0.59);
  box(face, ceramic, 0, 0, 0.405, 3.27, 2.26, 1.35, 0.62);
  box(face, rubber, 0, -0.018, 0.698, 3.129, 2.085, 0.91, 0.447);
  box(face, chrome, 0, -0.018, 0.744, 3.087, 2.045, 0.87, 0.425);
  box(face, black, 0, -0.018, 0.794, 3.05, 2.012, 0.84, 0.41).name = "visor";
  box(brain, dark, 0, 0, 0.64, 2.4, 1.66, 0.25, 0.1);
  for (let i = -3; i <= 3; i++)
    box(brain, alloy, i * 0.28, 0, 0.81, 0.18, 1.2, 0.14);
  for (let side of [-1, 1]) {
    const eye = group(face, side * 0.614, 0.006, 1.221);
    eye.name = "eye";
    eyes.push(eye);
    box(eye, lit, 0, 0, 0, 0.169, 0.467, 0.168, 0.084).scale.z = 0.17;
    let c = document.createElement("canvas");
    c.width = c.height = 128;
    let ctx = c.getContext("2d"),
      gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "#ffffff72");
    gradient.addColorStop(1, "#ffffff00");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    mesh(
      eye,
      new T.PlaneGeometry(0.53, 0.95),
      new T.MeshBasicMaterial({
        map: new T.CanvasTexture(c),
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
      0,
      0,
      0.019,
    );
    let ear = group(shell, side * 1.57, 0, -0.167);
    ear.rotation.y = (side * pi) / 2;
    for (let [r, z, m] of [
      [0.69, 0, rubber],
      [0.654, 0.04, chrome],
      [0.625, 0.074, dark],
      [0.55, 0.094, alloy],
      [0.527, 0.114, rubber],
      [0.493, 0.13, ceramic],
      [0.327, 0.134, chrome],
      [0.286, 0.14, dark],
      [0.238, 0.15, alloy],
    ])
      disk(ear, m, 0, 0, z, r, 0.08);
    ring(ear, led, 0, 0, 0.182, 0.388, 0.016, "z", pi * 1.46).rotation.z =
      pi * 0.68;
    for (let i = 0; i < 48; i++) {
      let a = (i * pi) / 24;
      box(
        ear,
        rubber,
        0.584 * Math.sin(a),
        0.584 * Math.cos(a),
        0.119,
        0.014,
        0.045,
        0.012,
        0.003,
      ).rotation.z = -a;
    }
    for (let i = -2; i <= 2; i++)
      disk(
        face,
        rubber,
        side * (1.07 + i * 0.054),
        -0.875,
        1.146,
        0.015,
        0.025,
      );
    for (let i = 0; i < 3; i++)
      box(
        shell,
        rubber,
        side * 1.577,
        0.038 + i * 0.12,
        -0.728,
        0.03,
        0.044,
        0.21,
      );
    const arm = group(bot, side * 1.37, -2.05);
    arm.name = "arm" + side;
    arms.push(arm);
    disk(arm, dark, 0, 0, 0, 0.422, 0.39, "x");
    disk(arm, alloy, side * 0.19, 0, 0, 0.353, 0.13, "x");
    box(arm, ceramic, side * 0.16, -0.39, 0, 0.77, 1.27, 0.94, 0.365);
    disk(arm, rubber, side * 0.528, -0.17, 0, 0.25, 0.038, "x");
    disk(arm, alloy, side * 0.551, -0.17, 0, 0.211, 0.036, "x");
    disk(arm, dark, side * 0.16, -1.04, 0, 0.31, 0.54, "x");
    box(arm, ceramic, side * 0.16, -1.57, 0.07, 0.64, 0.98, 0.76, 0.29);
    box(arm, rubber, side * 0.16, -2.14, 0.17, 0.52, 0.47, 0.59, 0.202);
    box(arm, dark, side * -0.095, -2.1, 0.355, 0.18, 0.3, 0.235, 0.08);
    const leg = group(bot, side * 0.514, -3.64);
    leg.name = "leg" + side;
    disk(leg, dark, 0, 0, 0, 0.4, 0.72, "x");
    box(leg, alloy, 0, -0.45, 0, 0.79, 0.85, 0.95, 0.24);
    disk(leg, rubber, 0, -0.966, 0, 0.37, 0.8, "x");
    disk(leg, chrome, side * 0.41, -0.966, 0, 0.22, 0.05, "x");
    box(leg, ceramic, 0, -1.37, 0, 0.831, 0.72, 0.97, 0.2);
    box(leg, ceramic, 0, -1.84, 0.16, 0.925, 0.47, 1.44, 0.2);
    box(leg, rubber, 0, -2.047, 0.16, 0.91, 0.127, 1.39, 0.05);
    for (let k = 0; k < 3; k++) {
      let path = new T.CatmullRomCurve3([
        new T.Vector3(side * (0.46 + k * 0.08), -1, 0.01),
        new T.Vector3(side * (0.47 + k * 0.082), -1.38, 0.26),
        new T.Vector3(side * (0.69 + k * 0.075), -1.76, 0.24),
      ]);
      mesh(
        neck,
        new T.TubeGeometry(path, 14, 0.042, 8, false),
        k === 1 ? alloy : rubber,
        0,
        0,
        0,
      );
    }
  }
  disk(face, dark, 0, 0.776, 1.214, 0.085, 0.02);
  disk(face, chrome, 0, 0.776, 1.228, 0.057, 0.012);
  disk(face, black, 0, 0.776, 1.237, 0.049, 0.014);
  disk(face, alloy, -0.012, 0.789, 1.245, 0.011, 0.006);
  for (let i = 0; i < 8; i++)
    disk(
      neck,
      [dark, chrome, rubber, alloy][i % 4],
      0,
      -1.07 - i * 0.085,
      0,
      0.42 + 0.042 * (i % 2),
      0.087,
      "y",
    );
  box(body, dark, 0, -0.23, 0, 2.12, 1.958, 1.37, 0.47);
  box(body, ceramic, 0, 0.023, 0.09, 2.38, 1.53, 1.555, 0.443);
  box(body, rubber, 0, 0.21, 0.883, 0.497, 0.137, 0.052, 0.025);
  const slider = box(body, orange, 0.13, 0.21, 0.923, 0.204, 0.132, 0.074);
  label(body, "D U E D", 0, -0.135, 0.876, 0.76);
  for (let i = -5; i <= 5; i++)
    disk(body, rubber, i * 0.059, -0.339, 0.87, 0.017, 0.02);
  const dock = group(bot, 0, -5.85);
  disk(dock, dark, 0, 0, 0.1, 1.57, 0.18, "y");
  ring(dock, alloy, 0, 0.082, 0.1, 1.525, 0.03, "y");
  box(dock, led, 0, 0, 1.67, 0.16, 0.031, 0.02);
  const light = (x, y, z, v) => {
    let l = new T.DirectionalLight(0xffffff, v);
    l.position.set(x, y, z);
    scene.add(l);
    return l;
  };
  let key = light(-4, 6, 3, 2),
    rim = light(3, 4, -3, 4),
    fill = light(5, 0, 2, 0.42);
  const shadowMap = document.createElement("canvas");
  shadowMap.width = shadowMap.height = 256;
  let shadowCtx = shadowMap.getContext("2d"),
    shade = shadowCtx.createRadialGradient(128, 128, 0, 128, 128, 127);
  shade.addColorStop(0, "#000a");
  shade.addColorStop(0.42, "#0004");
  shade.addColorStop(1, "#0000");
  shadowCtx.fillStyle = shade;
  shadowCtx.fillRect(0, 0, 256, 256);
  const shadow = mesh(
    dock,
    new T.PlaneGeometry(6.5, 5.5),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(shadowMap),
      transparent: true,
      depthWrite: false,
    }),
    0,
    -0.095,
    0.1,
  );
  shadow.rotation.x = -pi / 2;
  // Batch repeating details that share a rigid parent.
  function batch(parent) {
    const sets = new Map();
    for (let child of parent.children) {
      if (child.isGroup) batch(child);
      if (!child.isMesh || child === slider) continue;
      const key = child.geometry.uuid + child.material.uuid;
      if (!sets.has(key)) sets.set(key, []);
      sets.get(key).push(child);
    }
    for (const parts of sets.values())
      if (parts.length >= 3) {
        const inst = new T.InstancedMesh(
          parts[0].geometry,
          parts[0].material,
          parts.length,
        );
        parts.forEach((part, i) => {
          part.updateMatrix();
          inst.setMatrixAt(i, part.matrix);
          parent.remove(part);
        });
        parent.add(inst);
      }
  }
  batch(bot);
  head.name = "head";
  neck.name = "neck";
  body.name = "body";
  dock.name = "dock";
  let formation;

  let previous = 0,
    frames = 0,
    slow = 0,
    quality = 1;
  const pointer = { x: 0, y: 0 };
  addEventListener("pointermove", (e) => {
    pointer.x = e.clientX / innerWidth - 0.5;
    pointer.y = e.clientY / innerHeight - 0.5;
  });
  let w, h;
  function resize() {
    w = innerWidth;
    h = innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 780 ? 1 : 1.15));
    renderer.setSize(w, h, false);
  }
  resize();
  addEventListener("resize", resize);
  const mix = T.MathUtils.lerp;
  let pose = 0,
    armPose = 0,
    previousScene = 0;
  let yaw = -0.58,
    angle = 0,
    nod = 0;
  return function draw(n, p, state, t, mobile, reduce) {
    if (n === "vision" && reduce) p = 0;
    const hero = n === "arrival",
      end = n === "investment",
      vision = n === "vision",
      macro = hero || end,
      day = !macro && n !== "systems";
    if (previous && t > previous && t - previous < 0.3) {
      slow += t - previous > 0.028 ? 1 : 0;
      if (++frames === 65) {
        quality = T.MathUtils.clamp(
          quality + (slow > 28 ? -0.2 : slow < 3 ? 0.1 : 0),
          0.65,
          1,
        );
        const ratio = quality * Math.min(devicePixelRatio, mobile ? 1 : 1.15);
        if (Math.abs(renderer.getPixelRatio() - ratio) > 0.04)
          renderer.setPixelRatio(ratio);
        frames = slow = 0;
      }
    }
    const snap = previousScene !== n || reduce;
    const dt = Math.min(0.07, Math.max(0.001, t - previous));
    const damping = snap ? 1 : 1 - Math.exp(-10 * dt);
    previousScene = n;
    previous = t;
    let e = n === "assembly" ? Math.max(0, 1 - p / 0.72) : 0;
    pose = mix(pose, e, damping);
    e = pose;
    const playful = n === "systems" && state.system === 2 && !reduce;
    armPose = mix(
      armPose,
      playful ? 0.82 + 0.15 * Math.sin(t * 4) : 0,
      damping,
    );
    let focus = hero && !reduce ? Math.sin(p * pi) * (mobile ? 0.22 : 1) : 0;
    e += 0.36 * focus;
    face.position.z = e * 2.25;
    shell.position.z = -e * 1.5;
    head.position.y = e * 1.34;
    body.position.z = e * 0.52;
    dock.position.y = -5.85 - e;
    arms.forEach((a, i) => {
      a.position.x = (i ? 1 : -1) * (1.37 + e * 1.44);
      a.rotation.z = (i ? 1 : -1) * (0.056 + (i ? armPose * 0.62 : 0));
      a.rotation.x = i ? -armPose * 1.12 : 0;
    });
    const gap =
      mobile && !macro
        ? Math.max(0.22, Math.min(0.58, 1 - state.copyEnd / h))
        : 0;
    shadow.visible = day;
    brain.rotation.y = n === "systems" ? -0.28 * e : 0;

    let size = macro
      ? mobile
        ? Math.max(
            8.48,
            4.15 / camera.aspect,
            (hero ? 4.2 : 5.4) / Math.max(0.32, 1 - state.copyEnd / h),
          )
        : Math.max(5.14, 8.3 / camera.aspect)
      : mobile
        ? (n === "assembly" ? 11.85 : 9.85) / gap
        : Math.max(10.8 + e * 1.6, (10.3 + e * 5.7) / camera.aspect);
    if (hero) size -= focus * (mobile ? 0.2 : 0.98);
    if (end) size += p * (mobile ? 6.3 : 5.25);
    let dist = size / 0.517;
    camera.position.set(0, macro ? -0.16 : 2, dist);
    camera.lookAt(0, macro ? -0.61 + focus * 0.96 - (end ? p : 0) : -2.31, 0);
    let x = mobile
      ? 0
      : Math.min(
          0.236 * camera.aspect * size,
          macro ? size * 0.48 : size * 0.43,
        );

    if (hero && !mobile) x += size * focus * 0.19;
    camera.setViewOffset(
      w,
      h,
      (-x / size) * h,
      mobile
        ? -(macro
            ? Math.max(0.162, (state.copyEnd / h) * 0.5 - 0.02) + focus * 0.045
            : 0.475 - gap / 2) * h
        : 0,
      w,
      h,
    );
    let a = hero
      ? -0.75 + p * 0.79 - focus * 0.47
      : end
        ? 0
        : vision
          ? 0
          : n === "systems"
            ? [-0.36, -0.08, -0.24][state.system]
            : -0.35;
    if (n === "systems") a += state.rotation;
    yaw = mix(yaw, a, damping);
    bot.rotation.y = yaw;
    angle = mix(angle, hero ? 0.112 * (1 - p) : 0, damping);
    head.rotation.y = angle + pointer.x * 0.098;
    const greeting =
      n === "assembly" && !reduce && p > 0.72
        ? 0.24 * Math.sin((pi * (p - 0.72)) / 0.28) ** 2
        : 0;
    nod = mix(nod, (hero ? 0.085 : greeting) + pointer.y * 0.079, damping);
    head.rotation.x = nod + (reduce ? 0 : Math.sin(t * 1.4) * 0.013);
    head.rotation.z = mix(
      head.rotation.z,
      hero ? 0.042 : playful ? 0.13 : 0,
      damping,
    );
    eyes.forEach((eye) => {
      eye.scale.y = reduce
        ? 1
        : 1 - 0.94 * Math.pow(Math.max(0, Math.cos(t * 1.24)), 220);
      eye.position.y = -0.01 - pointer.y * 0.087;
    });
    slider.position.x = 0.13;
    scene.environmentIntensity = day ? 1.45 : 0.39;
    key.intensity = day ? 2.7 : 2.05;
    key.position.x = -5 + pointer.x * 6;
    fill.intensity = day ? 1.15 : 0.26;
    rim.intensity = day ? 2 : 4.6;
    renderer.toneMappingExposure = day ? 1.18 : 0.94;
    if (vision && !formation)
      formation = createFormation({
        scene,
        bot,
        group,
        box,
        disk,
        label,
        ceramic,
        dark,
        chrome,
        alloy,
        rubber,
        led,
        orange,
        batch,
      });
    bot.visible = !vision;
    if (formation) formation.root.visible = vision;
    if (vision)
      formation.update(camera, p, mobile, t, reduce, pointer, state.copyEnd, h);
    renderer.render(scene, camera);
  };
}
