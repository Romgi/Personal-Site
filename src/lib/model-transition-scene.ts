import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createTransitionModel } from "./transition-models";

export type TransitionKind = "vision" | "drive";
export type TransitionScene = {
  draw: (
    progress: number,
    width: number,
    height: number,
    force?: boolean,
  ) => void;
  dispose: () => void;
};

export function createTransitionScene(
  canvas: HTMLCanvasElement,
  image: HTMLElement,
  kind: TransitionKind,
): TransitionScene {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!context) throw new Error("WebGL is unavailable for this model.");
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  renderer.setClearColor(0, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const studio = new RoomEnvironment();
  const lighting = new THREE.PMREMGenerator(renderer);
  const environment = lighting.fromScene(studio, 0.04);
  lighting.dispose();
  studio.dispose();

  const scene = new THREE.Scene();
  scene.environment = environment.texture;
  scene.environmentIntensity = 1.15;
  const key = new THREE.DirectionalLight(0xfff2df, 2.6);
  key.position.set(-3, 5, 6);
  const edge = new THREE.DirectionalLight(0xb1cdff, 3.2);
  edge.position.set(3, 3, -2);
  const fill = new THREE.DirectionalLight(0xd6e2fb, 1.25);
  fill.position.set(4, -2, 4);
  scene.add(key, edge, fill);

  const model = createTransitionModel(kind);
  scene.add(model);
  const aperture = model.getObjectByName("transition-aperture")!;
  const openingRadius: number = aperture.userData.radius;
  const face = aperture.position;
  const camera = new THREE.PerspectiveCamera(31, 1, 0.008, 40);
  const perspective = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const firstPose = new THREE.Quaternion().setFromEuler(
    kind === "vision"
      ? new THREE.Euler(0.26, -0.7, -0.045)
      : new THREE.Euler(0.26, 0.55, -0.08),
  );
  const facingFront = new THREE.Quaternion();
  const projectedCenter = new THREE.Vector3();
  const projectedRim = new THREE.Vector3();
  const initialCenter = new THREE.Vector3();
  model.quaternion.copy(firstPose);
  new THREE.Box3().setFromObject(model, true).getCenter(initialCenter);
  let width = 0;
  let height = 0;
  let pixelRatio = 0;
  let lastProgress = -1;

  return {
    draw(progress, nextWidth, nextHeight, force = false) {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.65);
      if (
        !force &&
        width === nextWidth &&
        height === nextHeight &&
        pixelRatio === dpr &&
        progress === lastProgress
      )
        return;
      if (width !== nextWidth || height !== nextHeight || pixelRatio !== dpr) {
        width = nextWidth;
        height = nextHeight;
        pixelRatio = dpr;
        renderer.setPixelRatio(dpr);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      }
      lastProgress = progress;
      const align = THREE.MathUtils.smoothstep(progress, 0, 0.49);
      const approach = THREE.MathUtils.smoothstep(progress, 0.32, 0.98);
      const startDistance = 5.1 * Math.max(1, 1.12 / camera.aspect);
      const endDistance =
        (openingRadius * height) /
        (perspective * Math.hypot(width, height) * 1.06);
      model.quaternion.slerpQuaternions(firstPose, facingFront, align);
      model.position.copy(initialCenter).multiplyScalar(align - 1);
      camera.position.z =
        face.z +
        (startDistance - face.z) *
          Math.pow(endDistance / (startDistance - face.z), approach);
      model.updateMatrixWorld(true);
      camera.updateMatrixWorld(true);

      // The clip path follows the actual projected glass or axle rim.
      projectedCenter
        .copy(face)
        .applyMatrix4(model.matrixWorld)
        .project(camera);
      projectedRim.copy(face);
      projectedRim.y += openingRadius;
      projectedRim.applyMatrix4(model.matrixWorld).project(camera);
      const radius =
        0.5 *
        Math.hypot(
          (projectedRim.x - projectedCenter.x) * width,
          (projectedRim.y - projectedCenter.y) * height,
        ) *
        THREE.MathUtils.smoothstep(progress, 0.37, 0.51);
      image.style.clipPath = `circle(${radius}px at ${((projectedCenter.x + 1) * width) / 2}px ${((1 - projectedCenter.y) * height) / 2}px)`;
      // The project image covers the whole canvas at the end of travel.
      if (radius < Math.hypot(width, height) / 2 + 1)
        renderer.render(scene, camera);
    },
    dispose() {
      const materials = new Set<THREE.Material>();
      const geometries = new Set<THREE.BufferGeometry>();
      const textures = new Set<THREE.Texture>();
      model.traverse((part) => {
        if (!(part instanceof THREE.Mesh)) return;
        geometries.add(part.geometry);
        const list = Array.isArray(part.material)
          ? part.material
          : [part.material];
        list.forEach((material: THREE.Material) => materials.add(material));
        if (part instanceof THREE.InstancedMesh) part.dispose();
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => {
        Object.values(material).forEach((value) => {
          if (value instanceof THREE.Texture) textures.add(value);
        });
        material.dispose();
      });
      textures.forEach((texture) => texture.dispose());
      environment.dispose();
      renderer.dispose();
    },
  };
}
