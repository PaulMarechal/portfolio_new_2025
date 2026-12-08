import { useEffect, useMemo } from "react";
import { useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PANEL_POSITIONS = [
  [-1.33, 6.48, 2.38],
  [4.61, 4.83, 1.82],
  [-2.2, -5.65, -1.84],
  [2.63, -5.25, -2.17],
  [-3.01, 4.75, -3.57],
  [4.72, 1.82, -3.97],
  [-8.5, 0.4, 0],
  [8.5, 0.4, 0],
  [0, 0.5, 8.5],
  [0, -0.5, -8.5],
  [-5.7, -1.8, 6.4],
  [5.7, -1.8, 6.4],
  [-4.4, -5.7, 4.5],
  [4.4, -5.7, 4.5],
];
export const PROJECT_REFLECTION_COUNT = PANEL_POSITIONS.length;
// The centred mobile camera sees a different side of the same virtual studio.
const MOBILE_PANEL_POSITIONS = [
  [-2.79, 6.18, 1.9],
  [3.54, 5.56, 2.6],
  [-3.17, -4.77, -2.51],
  [1.31, -5.8, -2.04],
  [-3.6, 3.58, -4.16],
  [4.88, 3.01, -3.37],
  ...PANEL_POSITIONS.slice(6),
];

/** Sharp project atlas and finite world-space panels, independent of the main scene. */
export default function useProjectReflectionEnvironment(projects, mobile) {
  const anisotropy = useThree((state) =>
    Math.min(8, state.gl.capabilities.getMaxAnisotropy()),
  );
  const images = useMemo(
    () =>
      projects
        .slice(0, PROJECT_REFLECTION_COUNT)
        .map((project) =>
          mobile ? project.thumbnailSmall : project.thumbnail,
        ),
    [projects, mobile],
  );
  // These images are only drawn into the atlas on the CPU. useTexture would
  // also upload every source to this renderer, duplicating GPU memory/work.
  const sources = useLoader(THREE.TextureLoader, images);
  const resources = useMemo(() => {
    const size = mobile ? 1536 : 3072;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Project reflection atlas is unavailable.");
    context.clearRect(0, 0, size, size);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    // Uniform arrays keep a fixed length even when fewer projects are supplied.
    const positions = (mobile ? MOBILE_PANEL_POSITIONS : PANEL_POSITIONS).map(
      (position) => new THREE.Vector3().fromArray(position),
    );
    const rights = [];
    const ups = [];
    const halfSizes = Array.from(
      { length: PROJECT_REFLECTION_COUNT },
      () => new THREE.Vector2(0, 0),
    );
    const rects = Array.from(
      { length: PROJECT_REFLECTION_COUNT },
      () => new THREE.Vector4(0, 0, 0, 0),
    );
    const worldUp = new THREE.Vector3(0, 1, 0);
    positions.forEach((position) => {
      const normal = position.clone().normalize().negate();
      const right = worldUp.clone().cross(normal).normalize();
      rights.push(right);
      ups.push(normal.clone().cross(right).normalize());
    });

    sources.forEach((source, index) => {
      const aspect = source.image.width / source.image.height;
      const column = index % 4;
      const row = Math.floor(index / 4);
      const cellLeft = Math.floor((column * size) / 4);
      const cellRight = Math.floor(((column + 1) * size) / 4);
      const cellTop = Math.floor((row * size) / 4);
      const cellBottom = Math.floor(((row + 1) * size) / 4);
      const availableWidth = cellRight - cellLeft - 16;
      const availableHeight = cellBottom - cellTop - 16;
      const width = Math.min(availableWidth, availableHeight * aspect);
      const height = width / aspect;
      const x = cellLeft + (cellRight - cellLeft - width) / 2;
      const y = cellTop + (cellBottom - cellTop - height) / 2;
      context.drawImage(source.image, x, y, width, height);

      // A wider source reveals more of the page within each reflected cut.
      const panelWidth = index < 6 ? 6.2 : 14.5;
      halfSizes[index].set(panelWidth / 2, panelWidth / aspect / 2);
      // Canvas uses a top-left origin; the texture is sampled from bottom-left.
      rects[index].set(
        x / size,
        1 - (y + height) / size,
        width / size,
        height / size,
      );
    });

    const texture = new THREE.CanvasTexture(canvas);
    texture.name = "Project reflection atlas";
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.anisotropy = anisotropy;
    texture.generateMipmaps = true;
    texture.needsUpdate = true;
    return {
      texture,
      positions,
      rights,
      ups,
      halfSizes,
      rects,
      count: sources.length,
    };
  }, [sources, mobile, anisotropy]);

  useEffect(() => () => resources.texture.dispose(), [resources]);

  return resources;
}
