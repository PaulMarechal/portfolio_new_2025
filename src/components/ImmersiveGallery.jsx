import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Arrow, ProjectLink, Scene, useOpenProject } from "./Primitives";
import {
  galleryRadius,
  projectOffset,
  wrapProjectIndex,
} from "./galleryPosition";

const clamp = (value, end) => Math.max(0, Math.min(end, value));

const titleLayout = (title, position) => ({
  "--title-position": position,
  "--title-size": `${Math.min(9.6, 143 / title.length)}vw`,
});

export default function ImmersiveGallery({
  projects,
  activeIndex,
  setActiveIndex,
  reducedMotion,
  story,
}) {
  const stage = useRef(null);
  const settle = useRef(null);
  const gesture = useRef(null);
  const released = useRef(false);
  const pointerInside = useRef(false);
  const visiblePosition = useRef(activeIndex);
  const [windowIndex, setWindowIndex] = useState(activeIndex);
  const [announced, setAnnounced] = useState(projects[activeIndex].title);
  const openProject = useOpenProject();
  const motion = useRef({
    position: activeIndex,
    visualPosition: activeIndex,
    velocity: 0,
    hovered: null,
    dragging: false,
    step: 600,
  });
  const active = projects[activeIndex];
  const count = projects.length;

  const move = useCallback(
    (position) => {
      const data = motion.current;
      data.position = position;
      // Keep the camera within the rendered window on a large jump.
      const lag = position - data.visualPosition;
      if (reducedMotion) data.visualPosition = position;
      else if (Math.abs(lag) > galleryRadius - 0.5) {
        data.visualPosition = position - Math.sign(lag) * 0.4;
      }
      const center = Math.round(position);
      if (
        data.hovered !== null &&
        Math.abs(data.hovered - center) > galleryRadius
      )
        data.hovered = null;
      if (center === visiblePosition.current) return;
      visiblePosition.current = center;
      setWindowIndex(center);
      setActiveIndex(wrapProjectIndex(center, count));
    },
    [count, reducedMotion, setActiveIndex],
  );

  const settleAt = useCallback(
    (position) => {
      clearTimeout(settle.current);
      move(position);
      setAnnounced(projects[wrapProjectIndex(position, count)].title);
    },
    [count, move, projects],
  );

  const select = (index) => {
    const center = Math.round(motion.current.position);
    settleAt(center + projectOffset(center, index, count));
  };

  const stepBy = (direction) => {
    settleAt(Math.round(motion.current.position) + direction);
  };

  useEffect(() => {
    const surface = stage.current;
    const size = () => {
      const width = surface.clientWidth || window.innerWidth;
      motion.current.step =
        width < 700 ? width * 0.86 : Math.min(640, width * 0.46);
    };
    const wheel = (event) => {
      if (
        event.ctrlKey || event.metaKey || released.current || motion.current.dragging
      )
        return;
      const bounds = surface.getBoundingClientRect();
      if (bounds.top < 65 || bounds.bottom > window.innerHeight + 60) return;
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY) * 0.7;
      const unit =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? window.innerHeight
            : 1;
      const amount = (horizontal ? event.deltaX : event.deltaY * 2.4) * unit;
      if (!amount) return;
      event.preventDefault();
      move(motion.current.position + amount / motion.current.step);
      clearTimeout(settle.current);
      settle.current = setTimeout(
        () => settleAt(Math.round(motion.current.position)),
        220,
      );
    };
    const escape = (event) => {
      if (
        event.key === "Escape" &&
        (pointerInside.current || surface.contains(document.activeElement))
      )
        released.current = true;
    };
    size();
    surface.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", escape);
    window.addEventListener("resize", size, { passive: true });
    return () => {
      clearTimeout(settle.current);
      surface.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", escape);
      window.removeEventListener("resize", size);
    };
  }, [move, settleAt]);

  const pointerDown = (event) => {
    if (event.button !== 0 || event.isPrimary === false) return;
    clearTimeout(settle.current);
    gesture.current = {
      x: event.clientX,
      y: event.clientY,
      position: motion.current.position,
      step: motion.current.step,
      lastX: event.clientX,
      time: performance.now(),
      velocity: 0,
      locked: null,
    };
  };
  const pointerMove = (event) => {
    const drag = gesture.current;
    if (!drag) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.locked && Math.max(Math.abs(dx), Math.abs(dy)) > 7)
      drag.locked =
        Math.abs(dx) > Math.abs(dy) * 1.15 ? "horizontal" : "vertical";
    if (drag.locked !== "horizontal") return;
    event.preventDefault();
    clearTimeout(settle.current);
    motion.current.dragging = true;
    try {
      stage.current.setPointerCapture(event.pointerId);
    } catch (_) {}
    const now = performance.now();
    drag.velocity = (event.clientX - drag.lastX) / Math.max(8, now - drag.time);
    drag.lastX = event.clientX;
    drag.time = now;
    move(drag.position - dx / drag.step);
  };
  const pointerUp = (event) => {
    const drag = gesture.current;
    gesture.current = null;
    motion.current.dragging = false;
    try {
      stage.current.releasePointerCapture(event.pointerId);
    } catch (_) {}
    if (!drag || drag.locked !== "horizontal") return;
    const velocity = performance.now() - drag.time > 90 ? 0 : drag.velocity;
    const momentum = reducedMotion
      ? 0
      : clamp(Math.abs(velocity) * 115, motion.current.step * 1.1) *
        Math.sign(velocity);
    settleAt(Math.round(motion.current.position - momentum / drag.step));
  };
  const pointerCancel = (event) => {
    gesture.current = null;
    motion.current.dragging = false;
    motion.current.hovered = null;
    clearTimeout(settle.current);
    try {
      stage.current.releasePointerCapture(event.pointerId);
    } catch (_) {}
    const index = wrapProjectIndex(Math.round(motion.current.position), count);
    setAnnounced(projects[index].title);
  };
  const key = (event) => {
    const changes = { ArrowRight: 1, ArrowLeft: -1 };
    if (changes[event.key]) {
      event.preventDefault();
      stepBy(changes[event.key]);
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      select(event.key === "Home" ? 0 : count - 1);
    }
  };

  return (
    <>
      <div className="gallery-heading">
        <h2 id="selected-title">
          Une autre <span>dimension.</span>
        </h2>
        <p>Molette, glissement ou flèches.</p>
      </div>
      <div
        ref={stage}
        className="immersive-stage"
        role="region"
        aria-label="Galerie 3D des projets"
        aria-keyshortcuts="ArrowLeft ArrowRight Home End Escape"
        tabIndex={0}
        onKeyDown={key}
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerCancel}
        onPointerEnter={() => {
          pointerInside.current = true;
          released.current = false;
        }}
        onPointerLeave={() => {
          pointerInside.current = false;
          released.current = false;
          motion.current.hovered = null;
        }}
      >
        <Scene
          mode="gallery"
          projects={projects}
          activeIndex={activeIndex}
          onSelect={settleAt}
          onOpen={(id) => {
            if (motion.current.dragging) return;
            stage.current.focus({ preventScroll: true });
            openProject(`/projets/${id}`, motion.current.poster);
          }}
          reducedMotion={reducedMotion}
          galleryMotion={motion}
          galleryWindowIndex={windowIndex}
          scrollState={story}
        />
        <img
          ref={(element) => {
            motion.current.poster = element;
          }}
          className="gallery-transition-poster"
          data-project-id={active.id}
          src={active.thumbnail}
          alt=""
          aria-hidden="true"
        />
        <div
          ref={(element) => {
            motion.current.titles = element;
          }}
          className="gallery-titles"
          style={{ "--gallery-position": windowIndex }}
        >
          {projects.map((project, index) => {
            const offset = projectOffset(windowIndex, index, count);
            if (!offset || Math.abs(offset) > galleryRadius) return null;
            return (
              <span
                key={project.id}
                className="gallery-title"
                style={titleLayout(project.title, windowIndex + offset)}
                aria-hidden="true"
              >
                {project.title}
              </span>
            );
          })}
          <div
            className="gallery-title active-project"
            style={titleLayout(active.title, windowIndex)}
          >
            <h3 key={active.id}>
              <ProjectLink to={`/projets/${active.id}`}>{active.title}</ProjectLink>
            </h3>
          </div>
        </div>
      </div>
      <div
        className="gallery-controls"
        role="region"
        aria-label="Sélection des projets"
        onKeyDown={key}
      >
        <button
          className="round-button previous-project"
          type="button"
          aria-label="Projet précédent"
          onClick={() => stepBy(-1)}
        >
          <Arrow direction="left" />
        </button>
        <div className="gallery-minimap" role="group" aria-label="Index des projets">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              data-title={project.title}
              aria-label={`Sélectionner ${project.title}`}
              aria-pressed={index === activeIndex}
              onClick={() => select(index)}
              style={{
                  "--distance": Math.min(
                    4,
                    Math.abs(projectOffset(activeIndex, index, count)),
                  ),
              }}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
        <button
          className="round-button next-project"
          type="button"
          aria-label="Projet suivant"
          onClick={() => stepBy(1)}
        >
          <Arrow />
        </button>
        <Link to="/projets" className="gallery-collection-link">
          Toute la collection <Arrow />
        </Link>
      </div>
      <p className="sr-only" role="status">
        {announced}
      </p>
    </>
  );
}
