import { projectOffset } from "./galleryPosition";

// Keep the original PMNDRS track. Only fit each frame to its image ratio
// to its source ratio, then enlarge it slightly. The track and motion stay fixed.
export function layoutScreenshots(images, viewportWidth) {
  const spacing = viewportWidth * (viewportWidth < 10 ? 1 / 2 : 1 / 3);
  const maxWidth = Math.max(0.2, spacing - 0.8);
  return {
    sizes: images.map(({ width, height }) => {
      const ratio = width > 0 && height > 0 ? width / height : 1;
      const frameWidth = Math.min(maxWidth, 5 * ratio) * 1.12;
      return [frameWidth, frameWidth / ratio];
    }),
    spacing,
    count: images.length,
  };
}

export function screenshotTrackPosition(position, item, { spacing, count }) {
  const center = Math.round(position);
  return (projectOffset(center, item, count) + center - position) * spacing;
}
