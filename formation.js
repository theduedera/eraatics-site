import { MathUtils, Vector3, InstancedMesh, DynamicDrawUsage } from "three";

const { lerp, smootherstep } = MathUtils;
const pi = Math.PI;

// Share one draw call across matching rigid parts without losing individual hinges.
function batchModules(root, frame) {
  const groups = new Map();
  frame.traverseVisible((part) => {
    if (!part.isMesh || part.isInstancedMesh || part.material.transparent)
      return;
    const key = part.geometry.uuid + part.material.uuid;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(part);
  });
  const batches = [];
  for (const parts of groups.values()) {
    if (parts.length < 4) continue;
    const instances = new InstancedMesh(
      parts[0].geometry,
      parts[0].material,
      parts.length,
    );
    instances.instanceMatrix.setUsage(DynamicDrawUsage);
    instances.frustumCulled = false;
    for (const part of parts) part.visible = false;
    root.add(instances);
    batches.push({ instances, parts });
  }
  return () => {
    frame.updateMatrixWorld();
    for (const { instances, parts } of batches) {
      let count = 0;
      for (const part of parts) {
        let parent = part.parent;
        while (parent !== root && parent.visible) parent = parent.parent;
        if (parent === root) instances.setMatrixAt(count++, part.matrixWorld);
      }
      instances.count = count;
      instances.instanceMatrix.needsUpdate = true;
    }
  };
}

// One central frame and four pairs of folding modules. All motion is a function
// of scroll position, including the return path when scrolling backwards.
export function createFormation({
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
}) {
  const root = group(scene);
  const frame = group(root);
  const modules = [];
  const target = new Vector3();
  const core = bot.clone();
  frame.add(core);
  const floor = -5.94;
  const base = core.getObjectByName("dock");
  frame.add(base);
  base.position.y = -5.85;
  const dome = core.getObjectByName("head");
  const glass = dome.getObjectByName("visor");
  glass.material = glass.material.clone();
  glass.material.envMapIntensity = 0.18;
  glass.material.roughness = 0.38;
  glass.material.metalness = 0.08;
  const coreEyes = dome.getObjectsByProperty("name", "eye");

  const trunk = group(core, 0, -3.7);
  box(trunk, dark, 0, -0.1, 0, 3.25, 2.65, 1.85, 0.36);
  box(trunk, rubber, 0, -1.32, 0, 3.85, 0.8, 1.95, 0.27);
  for (let i = 0; i < 3; i++)
    box(
      trunk,
      alloy,
      0,
      -0.15 - i * 0.35,
      1,
      2.45 - i * 0.16,
      0.18,
      0.16,
      0.06,
    );
  box(trunk, ceramic, 0, -1.52, 0.91, 2.25, 0.78, 0.44, 0.16);
  box(trunk, dark, 0, 1.27, 0.08, 5.96, 1.24, 1.95, 0.32);
  box(trunk, ceramic, 0, 1.21, 0.92, 4.71, 1.85, 0.74, 0.39);
  box(trunk, rubber, 0, 1.31, 1.302, 1.48, 0.28, 0.07, 0.05);
  box(trunk, led, 0, 1.31, 1.344, 1.08, 0.09, 0.04);
  label(trunk, "D U E D", 0, 0.84, 1.303, 1.9);
  for (const s of [-1, 1]) {
    box(trunk, dark, s * 1.48, 0.84, 1.31, 0.73, 0.15, 0.06, 0.03);
    box(trunk, orange, s * 1.48, 0.84, 1.35, 0.42, 0.08, 0.04, 0.01);
    disk(trunk, chrome, s * 2.68, 1.15, 0, 0.52, 1.77, "x");
    disk(trunk, dark, s * 1.35, -1.94, 0, 0.68, 1.54, "x");
    box(trunk, ceramic, s * 1.49, -1.41, 0, 0.96, 1.02, 2.18, 0.3);
  }
  batch(trunk);
  // The lift carries the central robot while the legs dock underneath it.
  const lift = group(base, 0, 0, -0.85);
  for (let i = 0; i < 3; i++)
    disk(
      lift,
      i === 1 ? chrome : dark,
      0,
      1.5 + i * 2.92,
      0,
      0.5 - 0.1 * i,
      3.05,
      "y",
    );

  for (let pair = 0; pair < 4; pair++)
    for (const side of [-1, 1]) {
      const unit = bot.clone();
      frame.add(unit);
      const dock = unit.getObjectByName("dock");
      frame.add(dock);
      const jack = group(frame);
      for (let j = 0; j < 3; j++) {
        disk(
          jack,
          j === 1 ? chrome : alloy,
          0,
          (j + 0.5) / 3,
          0,
          0.27 - 0.06 * j,
          0.34,
          "y",
        );
      }
      const head = unit.getObjectByName("head");
      const body = unit.getObjectByName("body");
      head.getObjectByName("visor").material = glass.material;
      const eyes = head.getObjectsByProperty("name", "eye");
      const limbs = ["arm", "leg"].flatMap((type) =>
        [-1, 1].map((s) => unit.getObjectByName(type + s)),
      );
      const neck = unit.getObjectByName("neck");
      unit.traverse((c) => {
        if (c.isInstancedMesh || c.geometry?.type === "TubeGeometry")
          c.visible = false;
      });
      const joint = group(unit);
      const isLeg = pair < 2;
      const end = pair === 0 || pair === 3;
      // The cuff, pin and socket are carried by the module, not by the camera.
      box(joint, dark, 0, 0, 0, 1.62, 3.55, 1.62, 0.38);
      for (const sign of [-1, 1]) {
        box(joint, alloy, 0, sign * 1.21, 0, 1.98, 0.24, 1.88, 0.07);
        disk(joint, rubber, 0, sign * 1.66, 0, 0.66, 1.75, "x");
        disk(joint, chrome, side * 0.91, sign * 1.66, 0, 0.44, 0.13, "x");
        disk(joint, led, side * 0.99, sign * 1.66, 0, 0.24, 0.035, "x");
      }
      if (pair === 0) {
        box(joint, ceramic, 0, -1.93, 0.45, 2.56, 1.02, 3.82, 0.43);
        box(joint, rubber, 0, -2.42, 0.47, 2.6, 0.28, 3.86, 0.1);
        box(joint, dark, 0, -1.95, 2.34, 1.44, 0.23, 0.09, 0.04);
        box(joint, led, 0, -1.95, 2.4, 0.89, 0.07, 0.03, 0.01);
      }
      if (pair === 3) {
        box(joint, dark, 0, -2.05, 0.26, 1.53, 1.21, 1.61, 0.36);
        for (let j = -1; j <= 1; j++)
          box(joint, rubber, 0.43 * j, -2.36, 0.66, 0.395, 0.91, 1.1, 0.15);
        box(
          joint,
          alloy,
          -side * 0.73,
          -2.02,
          0.91,
          0.49,
          0.93,
          0.71,
          0.2,
        ).rotation.z = -side * 0.25;
      }
      if (end) {
        // Front shin and forearm guards slide down over the rear of the visor.
        box(joint, ceramic, 0, 0.04, 1.26, 2.16, 2.08, 0.28, 0.13);
        box(joint, dark, 0, 0.54, 1.417, 1.15, 0.18, 0.05);
        box(joint, led, 0, 0.54, 1.448, 0.73, 0.08, 0.026);
        for (let j = -1; j <= 1; j++)
          box(joint, alloy, 0.23 * j, -0.51, 1.41, 0.095, 0.49, 0.03);
      }
      if (pair === 2) {
        box(joint, ceramic, 0, 1.19, -0.1, 2.45, 0.67, 2.85, 0.26);
        box(joint, orange, 0, 1.29, 1.338, 1.27, 0.073, 0.03);
      }
      batch(joint);
      const x = side * [1.69, 1.45, 3.61, 3.87][pair];
      const y = [floor + 2.56, 0.11, 6.07, 2.6][pair];
      const z = [0, 0, 0, 0.46][pair];
      modules.push({
        pair,
        side,
        unit,
        dock,
        head,
        neck,
        body,
        limbs,
        joint,
        jack,
        eyes,
        x,
        y,
        z,
        isLeg,
        end,
      });
    }
  const sync = batchModules(root, frame);
  function update(camera, p, mobile, t, reduce, pointer, copyEnd, h) {
    const phase = (a, b) => smootherstep(p, a, b);
    const wide = phase(0.06, 0.31),
      gather = phase(0.31, 0.58),
      finish = phase(0.8, 0.975);
    const rise = phase(0.385, 0.62);
    const lock = phase(0.875, 0.98);
    const blink = reduce
      ? 1
      : 1 - 0.94 * Math.max(0, Math.cos(t * 1.17)) ** 180;
    for (const eye of coreEyes)
      eye.scale.y =
        blink * (1 - 0.98 * phase(0.47, 0.57) + 0.98 * phase(0.845, 0.895));
    const aspect = camera.aspect;
    frame.rotation.y =
      -0.28 * (1 - phase(0, 0.27)) +
      0.15 * Math.sin(pi * gather) -
      0.36 * finish;
    core.position.y = 8.7 * rise;
    dome.rotation.set(
      0.17 * Math.sin(pi * lock) + 0.025 * pointer.y,
      0.19 * finish + 0.06 * pointer.x,
      0,
    );

    dome.position.y = 0;
    core.rotation.set(0, 0, 0);
    const open = phase(0.44, 0.615);
    trunk.scale.set(0.3 + 0.7 * open, open, 0.48 + 0.52 * open);
    trunk.visible = open > 0;
    for (const s of [-1, 1]) {
      const arm = core.getObjectByName("arm" + s);
      arm.rotation.set(0, 0, s * lerp(0.056, 1.48, open));
      arm.position.z = -0.28 * open;
    }
    lift.scale.y = rise * (1 - phase(0.65, 0.79));
    lift.visible = lift.scale.y > 0.001;
    base.scale.set(1 + 1.45 * rise, 1, 1 + 0.7 * rise);
    base.position.y = -5.85 - 0.18 * rise;
    for (const m of modules) {
      const {
        pair,
        side,
        unit,
        dock,
        head,
        neck,
        body,
        limbs,
        joint,
        jack,
        eyes,
        x,
        y,
        z,
        isLeg,
        end,
      } = m;
      // Two ranks move into a clear V. Inner legs arrive first, then shoulders and wrists.
      const start = [0.36, 0.435, 0.505, 0.58][pair];
      const fold = phase(start, start + 0.135);
      const travel = phase(start + 0.055, start + 0.245);
      const seat = phase(start + 0.21, start + 0.268);
      const close = travel * 0.86 + seat * 0.14;
      const spread = mobile
        ? [4.58, 2.3, 6.95, 3.15]
        : [4.55, 9.22, 13.94, 18.61];
      const fromX = spread[pair] + (1 - wide) * (mobile ? 14 : 24);
      const fromZ = mobile ? [0, -10, -10, -20][pair] : [-4, -4, -6, -6][pair];
      const pass = phase(0.31, start + 0.12);
      const lane = side * lerp(fromX, [3.7, 6.55, 9.3, 12.15][pair], pass);
      const rail = lerp(fromZ, (pair - 1.5) * -3.8, pass);
      const entryX = x + side * (isLeg ? 0.75 : 1.55);
      const arc = Math.sin(travel * pi);
      unit.visible = p > 0.035;

      const foldedHeight = -3.34 * fold;
      const wristLift = pair === 3 ? 1.72 * (1 - Math.cos(0.49 * finish)) : 0;
      unit.position.set(
        lerp(lerp(lane, entryX, travel), x, seat),
        lerp(foldedHeight, y, travel) + arc * (isLeg ? 0.46 : 1.1) + wristLift,
        lerp(rail, z, close) +
          arc * side * 0.18 +
          (pair === 3 ? 1.72 * Math.sin(0.49 * finish) : 0),
      );
      const retract = phase(start + 0.244, start + 0.3);
      dock.position.set(unit.position.x, -5.85, unit.position.z - 0.62 * fold);
      dock.visible = unit.visible && retract < 1;
      dock.scale.setScalar(1 - retract);
      jack.position.copy(dock.position);
      const jackHeight =
        (unit.position.y - floor - (end ? 2.06 : 1.53)) * (1 - retract) * fold;
      jack.scale.y = Math.max(0.001, jackHeight);
      jack.visible = jackHeight > 0.02;
      const lean = side * (isLeg ? (pair === 0 ? 0 : 0.055) : 0.08);
      unit.rotation.set(
        pair === 3 ? -0.49 * finish : 0,
        -side * 0.2 * (1 - fold),
        lean * travel,
      );
      const signal = reduce
        ? 0
        : (1 - fold) *
          Math.max(0, Math.cos(t * 1.7 - pair * 0.87 - side * 0.31)) ** 6;
      for (const eye of eyes)
        eye.scale.y = 1 - 0.98 * smootherstep(fold, 0, 0.32);
      head.rotation.set(
        0.15 * signal,
        -side * (end ? pi : pi / 2) * fold + 0.18 * signal,
        0,
      );
      // Fold limbs backwards into the backpack as the visor turns into a joint housing.
      for (let j = 0; j < 4; j++) {
        const limb = limbs[j],
          s = j % 2 ? 1 : -1,
          arm = j < 2;
        limb.position.set(
          s * lerp(arm ? 1.37 : 0.514, arm ? 0.97 : 0.46, fold),
          lerp(arm ? -2.05 : -3.64, -1.07, fold),
          -1.5 * fold,
        );
        limb.rotation.set(
          pi * 0.94 * fold - (arm && j === 1 ? 0.55 * signal : 0),
          0,
          s * 0.056 * (1 - fold),
        );
      }
      body.position.set(0, lerp(-2.25, -0.1, fold), -1.17 * fold);
      neck.position.set(0, 1.1 * fold, -1.55 * fold);
      joint.visible = fold > 0.42;
      joint.scale.set(
        1,
        smootherstep(fold, 0.42, 1),
        smootherstep(fold, 0.42, 1),
      );
    }
    sync();
    const startSize = mobile
      ? Math.max(19, 9 / Math.max(0.24, 1 - copyEnd / h))
      : Math.max(11, 11 / aspect);
    const fullSize = mobile
      ? Math.max(38, 19.7 / aspect)
      : Math.max(23, 46 / aspect);
    let size = lerp(startSize, fullSize, wide);
    size = lerp(size, Math.max(23, (mobile ? 28 : 31) / aspect), gather);
    size = lerp(size, Math.max(21, 15 / aspect), phase(0.63, 0.85));
    size = lerp(size, Math.max(19.3, 13.6 / aspect), finish);
    // Leave room above the assembled robot for the phase label on wider screens.
    const labelSpace = Math.min(1, Math.max(0, (aspect - 0.55) / 0.2));
    size *= 1 + 0.2 * labelSpace * gather;
    const aimY =
      lerp(-2.31, 1.84, rise) - 0.95 * phase(0.24, 0.36) * (1 - rise);
    const high = wide * (1 - gather);
    const tilt = (mobile ? 0.69 : 0.205) * high - 0.079 * finish;
    const distance = size / 0.517;
    const centerZ = mobile ? -8.4 * high : 0;
    camera.position.set(
      0,
      aimY + 4.31 * (1 - wide) + Math.sin(tilt) * distance,
      centerZ + Math.cos(tilt) * distance,
    );
    target.set(0, aimY, centerZ);
    camera.lookAt(target);
    const yOffset = mobile
      ? Math.min(0.38, (copyEnd / h) * 0.5) * (1 - wide) + 0.073 * wide
      : 0.083 * wide;
    camera.setViewOffset(
      h * aspect,
      h,
      -(mobile ? 0 : 0.236) * (1 - wide) * h * aspect,
      -h * (yOffset * (1 - gather) + 0.095 * labelSpace * gather),
      h * aspect,
      h,
    );
  }
  return { root, update };
}
