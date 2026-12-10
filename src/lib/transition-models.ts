import {
  BoxGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  InstancedMesh,
  LatheGeometry,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  Path,
  ShaderMaterial,
  Shape,
  TubeGeometry,
  Vector2,
  Vector3,
  type BufferGeometry,
  type Material,
} from "three";

type ModelKind = "vision" | "drive";
type Point = [number, number];
const fullTurn = 2 * Math.PI;
const axleAxis = new Vector3(0, 0, 1);

function finish(color: number, metalness: number, roughness: number) {
  return new MeshStandardMaterial({ color, metalness, roughness });
}

/** Revolve a machinist's cross section, expressed as [radius, Z]. */
function turned(profile: Point[], segments = 80) {
  return new LatheGeometry(
    profile.map(([radius, z]) => new Vector2(radius, z)),
    segments,
  ).rotateX(Math.PI / 2);
}

function ring(outer: number, inner: number, back: number, front: number) {
  const lip = Math.min(0.012, (front - back) / 4, (outer - inner) / 4);
  return turned([
    [inner, back + lip],
    [inner + lip, back],
    [outer - lip, back],
    [outer, back + lip],
    [outer, front - lip],
    [outer - lip, front],
    [inner + lip, front],
    [inner, front - lip],
    [inner, back + lip],
  ]);
}

function polygon(outline: Point[]) {
  return new Shape(outline.map(([x, y]) => new Vector2(x, y)));
}

function roundHole(shape: Shape, x: number, y: number, radius: number) {
  const hole = new Path();
  hole.absarc(x, y, radius, 0, fullTurn, true);
  shape.holes.push(hole);
}

function cutPlate(shape: Shape, thickness: number, bevel = 0.012) {
  return new ExtrudeGeometry(shape, {
    depth: thickness - 2 * bevel,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: bevel,
    bevelThickness: bevel,
    curveSegments: 10,
  }).translate(0, 0, -(thickness / 2 - bevel));
}

function chamfered(width: number, height: number, cut: number) {
  const x = width / 2;
  const y = height / 2;
  return polygon([
    [-x + cut, -y],
    [x - cut, -y],
    [x, -y + cut],
    [x, y - cut],
    [x - cut, y],
    [-x + cut, y],
    [-x, y - cut],
    [-x, -y + cut],
  ]);
}

function part(
  group: Group,
  geometry: BufferGeometry,
  material: Material,
  x = 0,
  y = 0,
  z = 0,
) {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(x, y, z);
  group.add(mesh);
  return mesh;
}

function copies(
  group: Group,
  geometry: BufferGeometry,
  material: Material,
  count: number,
  place: (index: number, pose: Object3D) => void,
) {
  const mesh = new InstancedMesh(geometry, material, count);
  const pose = new Object3D();
  for (let index = 0; index < count; index++) {
    place(index, pose);
    pose.updateMatrix();
    mesh.setMatrixAt(index, pose.matrix);
  }
  mesh.computeBoundingSphere();
  group.add(mesh);
}

function socketBolts(
  group: Group,
  centers: Point[],
  z: number,
  radius: number,
  steel: Material,
  socket: Material,
) {
  const head = new CylinderGeometry(
    radius,
    radius * 0.91,
    radius * 0.3,
    16,
  ).rotateX(Math.PI / 2);
  const recess = new CylinderGeometry(
    radius * 0.5,
    radius * 0.5,
    0.002,
    6,
  ).rotateX(Math.PI / 2);
  copies(group, head, steel, centers.length, (i, pose) => {
    pose.position.set(...centers[i], z);
  });
  copies(group, recess, socket, centers.length, (i, pose) => {
    pose.position.set(...centers[i], z + radius * 0.15);
  });
}

function addAperture(group: Group, z: number, radius: number) {
  const anchor = new Object3D();
  anchor.name = "transition-aperture";
  anchor.position.z = z;
  anchor.userData.radius = radius;
  group.add(anchor);
}

function visionCamera() {
  const camera = new Group();
  camera.name = "Machine vision camera";
  const chassis = finish(0x4d5661, 0.78, 0.37);
  const housing = finish(0x333c47, 0.76, 0.32);
  const aluminum = finish(0xb8c2cc, 0.89, 0.28);
  const enamel = finish(0x233443, 0.66, 0.38);
  const black = finish(0x131820, 0.37, 0.42);
  const grip = finish(0x2e3138, 0.45, 0.52);
  const blue = finish(0x426b9b, 0.78, 0.3);
  const ticks = finish(0xd4d9de, 0.32, 0.47);

  // Extruded heat sink, with a slim gasket visible between the end plates.
  part(
    camera,
    cutPlate(chamfered(1.27, 1.06, 0.11), 0.92),
    housing,
    0,
    0,
    -0.37,
  );
  const endPlate = cutPlate(chamfered(1.38, 1.18, 0.13), 0.085);
  part(camera, endPlate, chassis, 0, 0, -0.85);
  part(camera, endPlate, chassis, 0, 0, 0.15);
  part(
    camera,
    cutPlate(chamfered(1.35, 1.15, 0.12), 0.026, 0.004),
    black,
    0,
    0,
    0.094,
  );

  copies(
    camera,
    new BoxGeometry(0.053, 0.045, 0.86),
    chassis,
    20,
    (i, pose) => {
      const side = i < 10 ? -1 : 1;
      pose.position.set(side * 0.641, -0.37 + (i % 10) * 0.083, -0.36);
    },
  );
  copies(
    camera,
    new BoxGeometry(0.039, 0.048, 0.86),
    chassis,
    12,
    (i, pose) => {
      pose.position.set(-0.46 + i * 0.084, 0.538, -0.36);
    },
  );
  socketBolts(
    camera,
    [
      [-0.552, -0.452],
      [0.552, -0.452],
      [-0.552, 0.452],
      [0.552, 0.452],
    ],
    0.198,
    0.043,
    aluminum,
    black,
  );

  // Lens mount, aperture index, focus grip and filter thread are separate parts.
  part(camera, ring(0.503, 0.322, 0.192, 0.252), aluminum);
  part(
    camera,
    turned([
      [0.335, 0.245],
      [0.4, 0.252],
      [0.398, 0.33],
      [0.425, 0.36],
      [0.428, 0.43],
      [0.411, 0.46],
      [0.41, 0.58],
      [0.447, 0.612],
      [0.447, 0.75],
      [0.421, 0.78],
      [0.424, 0.89],
      [0.46, 0.927],
      [0.46, 0.986],
      [0.455, 1.0],
      [0.405, 1.0],
      [0.391, 0.978],
      [0.365, 0.96],
      [0.345, 0.94],
      [0.32, 0.86],
      [0.2, 0.81],
    ]),
    black,
  );
  part(camera, ring(0.432, 0.403, 0.367, 0.417), blue);
  part(camera, ring(0.421, 0.39, 0.456, 0.539), enamel);
  copies(camera, new BoxGeometry(0.008, 0.005, 0.034), ticks, 32, (i, pose) => {
    const angle = (fullTurn * i) / 32;
    pose.position.set(-0.422 * Math.sin(angle), 0.422 * Math.cos(angle), 0.5);
    pose.rotation.z = angle;
    pose.scale.z = i % 4 === 0 ? 1.65 : 0.68;
  });
  copies(camera, new BoxGeometry(0.024, 0.015, 0.162), grip, 72, (i, pose) => {
    const angle = (fullTurn * i) / 72;
    pose.position.set(-0.448 * Math.sin(angle), 0.448 * Math.cos(angle), 0.68);
    pose.rotation.z = angle;
  });
  part(camera, ring(0.43, 0.4, 0.826, 0.841), housing);
  part(camera, ring(0.43, 0.4, 0.857, 0.872), housing);
  part(camera, ring(0.459, 0.446, 0.983, 0.994), chassis);

  // Curved coated glass gives the studio light a highlight that moves with view.
  const glass = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec3 viewPosition;
      varying vec3 viewNormal;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.);
        viewPosition = view.xyz;
        viewNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: `
      varying vec3 viewPosition;
      varying vec3 viewNormal;
      void main() {
        vec3 N = normalize(viewNormal), V = normalize(-viewPosition);
        vec3 reflection = reflect(-V, N);
        float grazing = pow(1. - max(0., dot(N, V)), 3.);
        // A tall white strip box and a smaller blue fill reflected in coated glass.
        vec3 light = normalize(vec3(-.96, .04, -.31));
        vec3 horizontal = normalize(cross(vec3(0., 1., 0.), light));
        vec3 vertical = cross(light, horizontal);
        vec2 uv = vec2(dot(reflection, horizontal), dot(reflection, vertical));
        vec2 edge = 1. - smoothstep(vec2(.037, .17), vec2(.115, .29), abs(uv));
        float strip = edge.x * edge.y * smoothstep(.2, .6, dot(reflection, light));
        float fill = smoothstep(.94, .995, dot(reflection, normalize(vec3(.48, -.37, .8))));
        vec3 coating = mix(vec3(.009, .02, .047), vec3(.05, .12, .13), grazing);
        vec3 color = coating + strip * vec3(.26, .43, .51) + fill * vec3(.12, .13, .25);
        gl_FragColor = vec4(color, .64 + .18 * max(grazing, strip));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  part(
    camera,
    turned([
      [0.355, 0.9],
      [0.32, 0.918],
      [0.26, 0.94],
      [0.16, 0.962],
      [0.07, 0.972],
      [0, 0.974],
    ]),
    glass,
  );
  part(camera, ring(0.343, 0.258, 0.872, 0.903), enamel);
  part(camera, ring(0.259, 0.19, 0.851, 0.867), blue);
  const iris = cutPlate(
    polygon([
      [0.078, 0.07],
      [0.171, -0.144],
      [0.234, -0.01],
      [0.145, 0.116],
    ]),
    0.004,
    0.0008,
  );
  copies(camera, iris, housing, 7, (i, pose) => {
    pose.position.z = 0.845 + i * 0.0005;
    pose.rotation.z = (fullTurn * i) / 7;
  });
  part(
    camera,
    turned([
      [0.2, 0.81],
      [0.11, 0.825],
      [0, 0.83],
    ]),
    black,
  );

  // The rear connector and removable foot also read in the three-quarter view.
  part(
    camera,
    cutPlate(chamfered(0.73, 0.15, 0.035), 0.64),
    chassis,
    0,
    -0.577,
    -0.35,
  );
  part(
    camera,
    cutPlate(chamfered(0.48, 0.27, 0.04), 0.15),
    aluminum,
    -0.18,
    0.09,
    -0.94,
  );
  part(
    camera,
    cutPlate(chamfered(0.39, 0.18, 0.025), 0.025, 0.004),
    black,
    -0.18,
    0.09,
    -1.02,
  );
  addAperture(camera, 0.974, 0.345);
  return camera;
}

function steeringGear(radius: number, teeth: number, bore: number) {
  const outline: Point[] = [];
  const toothProfile: Point[] = [
    [0, 0.93],
    [0.16, 0.93],
    [0.33, 1],
    [0.59, 1],
    [0.78, 0.93],
  ];
  for (let i = 0; i < teeth; i++) {
    for (const [phase, height] of toothProfile) {
      const angle = (fullTurn * (i + phase)) / teeth;
      outline.push([
        radius * height * Math.cos(angle),
        radius * height * Math.sin(angle),
      ]);
    }
  }
  const shape = polygon(outline);
  roundHole(shape, 0, 0, bore);
  if (teeth > 20) {
    for (let i = 0; i < 6; i++) {
      const angle = (fullTurn * i) / 6;
      roundHole(
        shape,
        0.58 * radius * Math.cos(angle),
        0.58 * radius * Math.sin(angle),
        radius * 0.163,
      );
    }
  }
  return cutPlate(shape, 0.068, 0.0015).rotateX(-Math.PI / 2);
}

function driveModule() {
  const drive = new Group();
  drive.name = "Swerve drive module";
  const tire = finish(0x17191b, 0.05, 0.87);
  const tread = finish(0x232628, 0.06, 0.79);
  const aluminum = finish(0xb8c3cc, 0.86, 0.33);
  const machined = finish(0x9eabb5, 0.92, 0.23);
  const frame = finish(0x3b4959, 0.78, 0.36);
  const blue = finish(0x476b9b, 0.8, 0.32);
  const black = finish(0x20262b, 0.5, 0.43);

  // A crowned tire with two interrupted rows of diagonal traction blocks.
  part(
    drive,
    turned([
      [0.555, -0.253],
      [0.62, -0.279],
      [0.705, -0.267],
      [0.759, -0.235],
      [0.786, -0.19],
      [0.798, -0.11],
      [0.801, 0],
      [0.798, 0.11],
      [0.786, 0.19],
      [0.759, 0.235],
      [0.705, 0.267],
      [0.62, 0.279],
      [0.555, 0.253],
      [0.555, -0.253],
    ]),
    tire,
  );
  // Bend each raised block around the tire crown and into the shoulder.
  const treadBlock = new BoxGeometry(0.068, 0.014, 0.216, 1, 1, 6);
  const vertices = treadBlock.getAttribute("position");
  for (let i = 0; i < vertices.count; i++) {
    const z = vertices.getZ(i) + 0.117;
    const radius = 0.806 - 0.013 * (z / 0.19) ** 2 - 0.027 * (z / 0.235) ** 7;
    vertices.setXYZ(
      i,
      vertices.getX(i) + z * 0.27,
      vertices.getY(i) + radius,
      z,
    );
  }
  treadBlock.computeVertexNormals();
  copies(drive, treadBlock, tread, 88, (i, pose) => {
    const side = i < 44 ? -1 : 1;
    const angle = (fullTurn * ((i % 44) + (side > 0 ? 0.36 : 0))) / 44;
    pose.rotation.set(0, side < 0 ? Math.PI : 0, 0);
    pose.rotateOnWorldAxis(axleAxis, angle);
  });
  part(drive, ring(0.711, 0.703, 0.26, 0.268), tread);
  part(drive, ring(0.665, 0.654, 0.27, 0.278), tread);

  // Milled spoke pockets are through-holes, so each side has proper parallax.
  const hub = new Shape();
  hub.absarc(0, 0, 0.57, 0, fullTurn, false);
  roundHole(hub, 0, 0, 0.15);
  for (let i = 0; i < 6; i++) {
    const start = (fullTurn * i) / 6 + 0.13;
    const end = start + 0.76;
    const pocket = new Path();
    pocket.absarc(0, 0, 0.465, start, end, false);
    pocket.absarc(0, 0, 0.29, end - 0.13, start + 0.09, true);
    pocket.closePath();
    hub.holes.push(pocket);
  }
  part(drive, cutPlate(hub, 0.165, 0.013), aluminum, 0, 0, 0.115);
  part(drive, ring(0.592, 0.51, -0.256, 0.255), frame);
  part(drive, ring(0.595, 0.567, 0.245, 0.27), machined);
  const boltCircle: Point[] = Array.from({ length: 6 }, (_, i) => [
    0.503 * Math.cos((fullTurn * i) / 6),
    0.503 * Math.sin((fullTurn * i) / 6),
  ]);
  socketBolts(drive, boltCircle, 0.213, 0.025, frame, black);

  // A lightened fork straddles the wheel from the steering bearing above.
  const fork = polygon([
    [-0.411, 0.835],
    [-0.374, 0.574],
    [-0.245, -0.035],
    [-0.202, -0.156],
    [-0.112, -0.228],
    [0.04, -0.24],
    [0.168, -0.192],
    [0.234, -0.067],
    [0.24, 0.178],
    [0.351, 0.579],
    [0.397, 0.835],
  ]);
  roundHole(fork, 0, 0, 0.164);
  fork.holes.push(
    polygon([
      [-0.254, 0.66],
      [0.232, 0.66],
      [0.139, 0.442],
      [0.074, 0.304],
      [-0.081, 0.304],
      [-0.177, 0.442],
    ]),
  );
  const cheeks = cutPlate(fork, 0.082, 0.016);
  part(drive, cheeks, frame, 0, 0, 0.343);
  part(drive, cheeks, frame, 0, 0, -0.343);
  part(drive, ring(0.243, 0.151, 0.367, 0.406), machined);
  part(drive, ring(0.213, 0.156, 0.405, 0.429), black);
  part(drive, ring(0.193, 0.145, 0.42, 0.46), blue);
  part(drive, ring(0.163, 0.146, 0.45, 0.475), machined);
  socketBolts(
    drive,
    [
      [-0.292, 0.737],
      [0.287, 0.737],
    ],
    0.388,
    0.047,
    aluminum,
    black,
  );

  const plate = chamfered(1.12, 1.04, 0.14);
  for (const x of [-0.438, 0.438]) {
    for (const z of [-0.396, 0.396]) roundHole(plate, x, z, 0.046);
  }
  part(drive, cutPlate(plate, 0.094).rotateX(-Math.PI / 2), aluminum, 0, 0.855);
  part(
    drive,
    ring(0.389, 0.22, 0.005, 0.072).rotateX(-Math.PI / 2),
    black,
    0,
    0.893,
  );
  part(
    drive,
    ring(0.358, 0.208, 0.052, 0.106).rotateX(-Math.PI / 2),
    machined,
    0,
    0.893,
  );
  part(drive, steeringGear(0.365, 36, 0.089), blue, 0, 1.029);
  part(
    drive,
    ring(0.147, 0.087, 0.158, 0.186).rotateX(-Math.PI / 2),
    blue,
    0,
    0.893,
  );

  // The upright motor drives a small pinion against the steering ring.
  const motor = new Group();
  motor.position.set(-0.424, 0, -0.207);
  drive.add(motor);
  part(motor, steeringGear(0.126, 12, 0.04), machined, 0, 1.029);
  const mounts = [
    [-0.114, 0.139],
    [0.149, -0.097],
  ];
  for (const [x, z] of mounts) {
    part(
      motor,
      new CylinderGeometry(0.035, 0.043, 0.187, 6),
      aluminum,
      x,
      0.994,
      z,
    );
  }
  const motorPlate = cutPlate(chamfered(0.418, 0.415, 0.085), 0.045);
  part(motor, motorPlate.rotateX(-Math.PI / 2), frame, 0, 1.103);
  part(
    motor,
    turned([
      [0, 1.122],
      [0.183, 1.122],
      [0.205, 1.149],
      [0.205, 1.185],
      [0.19, 1.205],
      [0.19, 1.428],
      [0.203, 1.447],
      [0.203, 1.486],
      [0.169, 1.522],
      [0, 1.522],
    ]).rotateX(-Math.PI / 2),
    black,
  );
  copies(motor, new BoxGeometry(0.026, 0.204, 0.014), frame, 28, (i, pose) => {
    const angle = (fullTurn * i) / 28;
    pose.position.set(0.192 * Math.sin(angle), 1.318, 0.192 * Math.cos(angle));
    pose.rotation.y = angle;
  });
  part(motor, ring(0.202, 0.171, 1.168, 1.188).rotateX(-Math.PI / 2), machined);
  const endBell = new Shape();
  endBell.absarc(0, 0, 0.165, 0, fullTurn, false);
  roundHole(endBell, 0, 0, 0.045);
  for (let i = 0; i < 6; i++) {
    const angle = (fullTurn * i) / 6;
    roundHole(endBell, 0.111 * Math.cos(angle), 0.111 * Math.sin(angle), 0.027);
  }
  part(
    motor,
    cutPlate(endBell, 0.015, 0.002).rotateX(-Math.PI / 2),
    aluminum,
    0,
    1.523,
  );
  part(motor, ring(0.081, 0.038, 1.527, 1.548).rotateX(-Math.PI / 2), frame);
  part(motor, new BoxGeometry(0.126, 0.08, 0.094), black, 0, 1.456, -0.193);
  const positiveLead = finish(0x813527, 0.04, 0.64);
  for (const side of [-1, 1]) {
    const curve = new CatmullRomCurve3([
      new Vector3(side * 0.029, 1.468, -0.222),
      new Vector3(side * 0.033, 1.455, -0.3),
      new Vector3(0.099 + side * 0.034, 1.318, -0.366),
      new Vector3(0.255 + side * 0.024, 1.105, -0.364),
      new Vector3(0.31 + side * 0.018, 0.945, -0.295),
    ]);
    part(
      motor,
      new TubeGeometry(curve, 18, 0.015, 7, false),
      side > 0 ? positiveLead : black,
    );
  }

  // Rear reduction stack: a spur gear, its retaining plate, and the drive motor.
  part(drive, ring(0.432, 0.15, -0.475, -0.395), frame);
  copies(drive, new BoxGeometry(0.032, 0.034, 0.068), frame, 48, (i, pose) => {
    const angle = (fullTurn * i) / 48;
    pose.position.set(
      -0.431 * Math.sin(angle),
      0.431 * Math.cos(angle),
      -0.436,
    );
    pose.rotation.z = angle;
  });
  part(drive, ring(0.295, 0.147, -0.501, -0.467), aluminum);
  part(
    drive,
    turned([
      [0.01, -0.85],
      [0.17, -0.85],
      [0.21, -0.817],
      [0.224, -0.77],
      [0.224, -0.517],
      [0.202, -0.487],
      [0.19, -0.434],
      [0.015, -0.43],
    ]),
    black,
    0,
    0.548,
  );
  part(drive, ring(0.227, 0.17, -0.78, -0.756), machined, 0, 0.548);
  addAperture(drive, 0.475, 0.143);
  return drive;
}

export function createTransitionModel(kind: ModelKind): Group {
  return kind === "vision" ? visionCamera() : driveModule();
}
