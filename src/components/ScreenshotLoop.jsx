import React, { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { IconChevronLeft, IconChevronRight, IconMaximize } from "@tabler/icons-react";
import { wrapProjectIndex } from "./galleryPosition";
import { layoutScreenshots, screenshotTrackPosition } from "./screenshotDimensions";

export function ScreenshotCaption({ image, label }) {
  return (
    <figcaption className="detail-screenshot-caption">
      <span>{label}</span>
      <a
        href={image}
        target="_blank"
        rel="noreferrer"
        aria-label={`Agrandir la capture — ${label} (nouvel onglet)`}
        title="Agrandir la capture"
      >
        <IconMaximize size={17} stroke={1.4} aria-hidden="true" />
      </a>
    </figcaption>
  );
}

const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));
const ScreenshotScene = lazy(() => import("./ScreenshotScene"));

export default function ScreenshotLoop({ shots }) {
  const viewport = useRef(null);
  const step = useRef(null);
  const motion = useRef({ position: 0, delta: 0, reduced: false });
  const redraw = useRef(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneEnabled, setSceneEnabled] = useState(false);
  const [index, setIndex] = useState(0);
  const copies = [...shots, ...shots, ...shots];
  const active = shots[index];

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setSceneEnabled(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSceneEnabled(true);
      observer.disconnect();
    }, { root: viewport.current.closest(".project-dialog-scroll") });
    observer.observe(viewport.current);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const surface = viewport.current;
    const dialog = surface.closest("dialog");
    const slides = [...surface.querySelectorAll(".detail-loop-slide")];
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let position = 0;
    let target = 0;
    let displayed = 0;
    let spacing = 450;
    let gesture;
    let frame;
    let lastTime;
    let depth = 0;
    let scrollDelta = 0;
    let pixelsPerUnit = 100;
    let layout;
    let wheelReleased = false;
    let wheelUsed = false;

    const draw = (time) => {
      frame = undefined;
      const elapsed = lastTime === undefined ? 1 / 60 : Math.min((time - lastTime) / 1000, 0.05);
      const ease = 1 - Math.exp(-4 * elapsed);
      lastTime = time;
      const difference = target - position;
      const previous = position;
      if (preference.matches || Math.abs(difference) < 0.001) position = target;
      else position += difference * (gesture?.horizontal ? 1 : ease);
      // The reference's four-page track spans nine image intervals.
      scrollDelta += (Math.abs(previous - position) / 9 - scrollDelta) * ease;
      if (preference.matches) scrollDelta = 0;
      depth += (scrollDelta * 50 - depth) * ease;
      motion.current = { position, delta: scrollDelta, reduced: preference.matches };
      redraw.current?.();

      const center = Math.round(position);
      slides.forEach((slide, current) => {
        const z = (current + 1) % 3 - 1 + (preference.matches ? 0 : depth);
        const x = screenshotTrackPosition(position, current, layout);
        slide.style.setProperty("--detail-loop-x", `${x * pixelsPerUnit}px`);
        slide.style.setProperty("--detail-loop-z", `${z * pixelsPerUnit}px`);

      });
      const next = wrapProjectIndex(center, shots.length);
      if (next !== displayed) {
        displayed = next;
        setIndex(next);
      }
      if (position !== target || scrollDelta > 0.00001 || depth > 0.0001) schedule();
      else lastTime = undefined;
    };

    const schedule = () => {
      if (frame === undefined) frame = requestAnimationFrame(draw);
    };
    const move = (to) => {
      target = to;
      schedule();
    };
    step.current = (delta) => move(Math.round(target) + delta);

    const resize = () => {
      // Match the default R3F camera (75° field of view, z = 5).
      pixelsPerUnit = (surface.clientHeight || 600) / (2 * Math.tan(75 * Math.PI / 360) * 5);
      const worldWidth = (surface.clientWidth || 1260) / pixelsPerUnit;
      const dimensions = slides.map((slide) => {
        const image = slide.querySelector("img");
        return {
          width: image.naturalWidth || Number(image.getAttribute("width")),
          height: image.naturalHeight || Number(image.getAttribute("height")),
        };
      });
      layout = layoutScreenshots(dimensions, worldWidth);
      spacing = surface.clientWidth ? layout.spacing * pixelsPerUnit : 420;
      surface.style.setProperty("--detail-loop-perspective", `${pixelsPerUnit * 5}px`);
      slides.forEach((slide, item) => {
        const [width, height] = layout.sizes[item];
        slide.style.width = `${width * pixelsPerUnit}px`;
        slide.style.height = `${height * pixelsPerUnit}px`;
      });
      schedule();
    };
    const wheel = (event) => {
      if (event.ctrlKey || event.metaKey || wheelReleased || gesture?.horizontal) return;
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? spacing : 1;
      const amount = (horizontal ? event.deltaX : event.deltaY / 2) * unit;
      if (!amount) return;
      event.preventDefault();
      wheelUsed = true;
      move(target + clamp(amount / spacing, 1.5));
    };
    const resetWheel = () => {
      wheelReleased = false;
      wheelUsed = false;
    };
    const pointerDown = (event) => {
      if (event.isPrimary === false || event.button !== 0) return;
      resetWheel();
      gesture = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        lastX: event.clientX,
        time: performance.now(),
        velocity: 0,
        start: position,
      };
    };
    const pointerMove = (event) => {
      if (!gesture || gesture.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x;
      const dy = event.clientY - gesture.y;
      if (!gesture.horizontal) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 7) return;
        if (Math.abs(dx) <= Math.abs(dy)) {
          gesture = undefined;
          return;
        }
        gesture.horizontal = true;
        surface.setPointerCapture?.(event.pointerId);
      }
      const now = performance.now();
      gesture.velocity = (event.clientX - gesture.lastX) / Math.max(8, now - gesture.time);
      gesture.lastX = event.clientX;
      gesture.time = now;
      move(gesture.start - dx / spacing);
    };
    const pointerEnd = (event) => {
      if (!gesture || gesture.id !== event.pointerId) return;
      const drag = gesture;
      gesture = undefined;
      if (!drag.horizontal) return;
      const hasInertia = event.type === "pointerup" && !preference.matches && performance.now() - drag.time < 90;
      if (hasInertia) move(target - clamp(drag.velocity * 95 / spacing, 1));
    };
    const key = (event) => {
      const onGallery = event.target === surface;
      if (onGallery && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        event.preventDefault();
        step.current(event.key === "ArrowLeft" ? -1 : 1);
      } else if (
        event.key === "Escape" &&
        !wheelReleased &&
        (wheelUsed || onGallery) &&
        !dialog.querySelector(".menu-is-open")
      ) {
        event.preventDefault();
        wheelReleased = true;
        if (onGallery) surface.closest("section")?.querySelector("h2")?.focus({ preventScroll: true });
      }
    };

    resize();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
    observer?.observe(surface);
    surface.addEventListener("load", resize, true);
    preference.addEventListener("change", schedule);
    surface.addEventListener("wheel", wheel, { passive: false });
    dialog.addEventListener("keydown", key);
    surface.addEventListener("pointerleave", resetWheel);
    surface.addEventListener("pointerdown", pointerDown);
    surface.addEventListener("pointermove", pointerMove);
    surface.addEventListener("pointerup", pointerEnd);
    surface.addEventListener("pointercancel", pointerEnd);
    surface.addEventListener("lostpointercapture", pointerEnd);
    return () => {
      step.current = null;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      surface.removeEventListener("load", resize, true);
      preference.removeEventListener("change", schedule);
      surface.removeEventListener("wheel", wheel);
      dialog.removeEventListener("keydown", key);
      surface.removeEventListener("pointerleave", resetWheel);
      surface.removeEventListener("pointerdown", pointerDown);
      surface.removeEventListener("pointermove", pointerMove);
      surface.removeEventListener("pointerup", pointerEnd);
      surface.removeEventListener("pointercancel", pointerEnd);
      surface.removeEventListener("lostpointercapture", pointerEnd);
    };
  }, [shots.length]);

  return (
    <figure className="detail-screenshot-loop">
      <div
        ref={viewport}
        className="detail-loop-viewport"
        data-scene-ready={sceneReady || undefined}
        role="region"
        aria-label="Galerie des captures"
        aria-keyshortcuts="ArrowLeft ArrowRight Escape"
        aria-describedby="detail-loop-help"
        tabIndex={0}
      >
        {copies.map(({ image, width, height }, item) => (
          <div key={`${image}-${item}`} className="detail-loop-slide" aria-hidden="true">
            <img src={image} width={width} height={height} alt="" draggable={false} loading="lazy" decoding="async" />
          </div>
        ))}
        {sceneEnabled && <div className="detail-loop-webgl" aria-hidden="true">
          <Suspense fallback={null}>
            <ScreenshotScene shots={copies} motion={motion} redraw={redraw} onReady={setSceneReady} />
          </Suspense>
        </div>}
      </div>
      <div className="detail-loop-controls">
        <p id="detail-loop-help">Molette ou glissement. Échap pour quitter la galerie.</p>
        <div>
          <button type="button" aria-label="Capture précédente" onClick={() => step.current?.(-1)}>
            <IconChevronLeft size={20} stroke={1.5} aria-hidden="true" />
          </button>
          <span aria-hidden="true">{index + 1} / {shots.length}</span>
          <button type="button" aria-label="Capture suivante" onClick={() => step.current?.(1)}>
            <IconChevronRight size={20} stroke={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">{active.label}{active.alt ? `. ${active.alt}` : ""}</span>
      <ScreenshotCaption image={active.image} label={active.label} />
    </figure>
  );
}
