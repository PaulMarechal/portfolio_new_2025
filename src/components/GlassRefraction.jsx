import React, { useEffect, useId, useState } from "react";
import "./liquid-glass.css";

function createLensMap(surfaceWidth, surfaceHeight) {
  const canvas = document.createElement("canvas");
  // Wide surfaces can reuse a smaller map without changing the filter area.
  const resolution = Math.min(1, 512 / Math.max(surfaceWidth, surfaceHeight));
  const width = Math.max(1, Math.round(surfaceWidth * resolution));
  const height = Math.max(1, Math.round(surfaceHeight * resolution));
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const image = context.createImageData(width, height);
  const horizontal = width >= height;
  const radius = Math.min(width, height) / 2;

  for (let y = 0; y < height; y += 1) {
    const centerY = horizontal ? radius : Math.max(radius, Math.min(y + 0.5, height - radius));
    const dy = y + 0.5 - centerY;
    for (let x = 0; x < width; x += 1) {
      // Follow the long axis of both horizontal buttons and tall panels.
      const centerX = horizontal ? Math.max(radius, Math.min(x + 0.5, width - radius)) : radius;
      const dx = x + 0.5 - centerX;
      const distance = Math.hypot(dx, dy);
      const bend = Math.min(1, distance / radius) ** 4;
      const inward = distance > 0 ? (0.48 * bend) / distance : 0;
      const pixel = (y * width + x) * 4;
      image.data[pixel] = 255 * (0.5 - dx * inward);
      image.data[pixel + 1] = 255 * (0.5 - dy * inward);
      image.data[pixel + 3] = 255;
    }
  }

  context.putImageData(image, 0, 0);
  return { href: canvas.toDataURL(), width: surfaceWidth, height: surfaceHeight };
}

export default function GlassRefraction({ surface, displacement = 54 }) {
  const id = `glass-refraction-${useId()}`;
  const [map, setMap] = useState(null);

  useEffect(() => {
    // Some engines parse backdrop-filter URLs without rendering displacement.
    // Keep the CSS glass surface available everywhere and opt in on Chromium.
    if (!/\b(?:Chrome|Chromium)\//.test(navigator.userAgent)
      || typeof ResizeObserver === "undefined") return undefined;

    const capsule = surface.current;
    let lastWidth = 0;
    let lastHeight = 0;
    const update = () => {
      const mapWidth = capsule.offsetWidth;
      const mapHeight = capsule.offsetHeight;
      if (!mapWidth || !mapHeight || (mapWidth === lastWidth && mapHeight === lastHeight)) return;
      lastWidth = mapWidth;
      lastHeight = mapHeight;
      setMap(createLensMap(mapWidth, mapHeight));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(capsule, { box: "border-box" });
    return () => observer.disconnect();
  }, [surface]);

  useEffect(() => {
    if (!map) return undefined;
    const capsule = surface.current;
    capsule.style.setProperty("--glass-refraction", `url("#${id}")`);
    return () => capsule.style.removeProperty("--glass-refraction");
  }, [id, map, surface]);

  if (!map) return null;
  return (
    <svg className="liquid-glass-optics" width="0" height="0" aria-hidden="true">
      <filter id={id} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage {...map} preserveAspectRatio="none" result="lensMap" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="lensMap"
          scale={displacement}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}
