import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Link, useLocation, useMatch, useNavigate } from "react-router-dom";
const OpticalScene = lazy(() => import("./OpticalScene"));
export function Arrow({ direction = "right", ...props }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`arrow arrow-${direction}`}
      {...props}
    >
      <path
        d="M4 12h15M13 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}
export function Scene({ mode, projects = [], activeIndex = 0, ...props }) {
  const projectOpen = Boolean(useMatch("/projets/:id"));
  const root = useRef(null);
  const [ready, setReady] = useState(mode === "hero");
  useEffect(() => {
    if (ready) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setReady(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [ready]);
  const project = projects[activeIndex];
  const placeholder = (
    <div
      className={`scene-placeholder scene-placeholder-${mode}`}
      aria-hidden="true"
    >
      {project?.image && (
        <img
          src={project.thumbnailSmall || project.image}
          alt=""
          loading={mode === "hero" ? "eager" : "lazy"}
        />
      )}
    </div>
  );
  return (
    <div ref={root} className="scene-mount">
      {ready ? (
        <Suspense fallback={placeholder}>
          <OpticalScene
            paused={projectOpen}
            mode={mode}
            projects={projects}
            activeIndex={activeIndex}
            {...props}
          />
        </Suspense>
      ) : (
        placeholder
      )}
    </div>
  );
}

let projectTransition;

export function projectMotionEnabled() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export async function finishProjectTransition() {
  const transition = projectTransition;
  transition?.skipTransition?.();
  await transition?.finished.catch(() => {});
}

export async function animateProject(source, update, destination) {
  const page = document.documentElement;
  const phase = destination
    ? "project-transition-closing"
    : "project-transition-opening";
  const mark = (element, travelling) => {
    if (!element) return;
    element.style.viewTransitionName = travelling ? "project-visual" : "";
    element.classList.toggle("is-travelling", travelling);
  };
  let sourceSnapshot;
  let transitionSource = source;
  if (!destination && source?.classList.contains("gallery-transition-poster")) {
    // Freeze the rendered card in viewport coordinates. Its live WebGL/DOM
    // proxy can otherwise move as inertia settles or the dialog locks scrolling.
    const bounds = source.getBoundingClientRect();
    sourceSnapshot = source.cloneNode(false);
    sourceSnapshot.className = "project-transition-source";
    sourceSnapshot.removeAttribute("style");
    Object.assign(sourceSnapshot.style, {
      left: `${bounds.left}px`, top: `${bounds.top}px`,
      width: `${bounds.width}px`, height: `${bounds.height}px`,
    });
    document.body.appendChild(sourceSnapshot);
    transitionSource = sourceSnapshot;
  }
  let updated = false;
  try {
    page.classList.add("project-transition-active", phase);
    mark(transitionSource, true);
    const transition = document.startViewTransition(() => {
      mark(transitionSource, false);
      sourceSnapshot?.remove();
      mark(destination, true);
      updated = true;
      return update();
    });
    projectTransition = transition;
    transition.ready.then(
      () => {
        if (!destination)
          document
            .querySelector(".project-dialog[open]")
            ?.setAttribute("data-shared-transition", "");
      },
      () => {},
    );
    transition.updateCallbackDone.catch(() => {});
    await transition.finished.catch(() => {});
  } catch (_) {
    if (!updated) await update();
  } finally {
    projectTransition = undefined;
    mark(transitionSource, false);
    sourceSnapshot?.remove();
    mark(destination, false);
    page.classList.remove("project-transition-active", phase);
  }
}

function waitForProjectDialog() {
  const isOpen = () => document.querySelector(".project-dialog[open]");
  if (isOpen()) return undefined;

  return new Promise((resolve) => {
    // BrowserRouter schedules its render concurrently. Observe the commit
    // rather than waiting for a frame while the browser is capturing.
    const finish = () => {
      observer.disconnect();
      clearTimeout(timeout);
      resolve();
    };
    const observer = new MutationObserver(() => {
      if (isOpen()) finish();
    });
    const timeout = setTimeout(finish, 420);
    observer.observe(document.body, { childList: true, subtree: true });
  });
}

function waitForProjectCover() {
  const image = document.querySelector(".project-dialog[open] .detail-hero-image img");
  if (!image?.decode) return;
  // Capture the decoded cover, rather than swapping a low-resolution preview
  // for the real image after the morph. Slow/broken images never block navigation.
  return new Promise((resolve) => {
    const timeout = setTimeout(resolve, 250);
    image.decode().catch(() => {}).then(() => {
      clearTimeout(timeout);
      resolve();
    });
  });
}

export function useOpenProject() {
  const location = useLocation();
  const navigate = useNavigate();
  return (to, source) => {
    const page = document.documentElement;
    if (page.classList.contains("project-transition-active")) return;
    const open = () =>
      navigate(to, {
        state: { projectBackground: location },
      });
    if (!source || !document.startViewTransition || !projectMotionEnabled()) {
      open();
      return;
    }
    return animateProject(source, async () => {
      flushSync(open);
      await waitForProjectDialog();
      await waitForProjectCover();
    });
  };
}

export function ProjectLink({ to, children, ...props }) {
  const openProject = useOpenProject();
  const open = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (props.target && props.target !== "_self")
    )
      return;
    event.preventDefault();
    const link = event.currentTarget;
    link.focus({ preventScroll: true });
    openProject(
      to,
      link.querySelector(".project-image-wrap") ||
        document.querySelector(".gallery-transition-poster"),
    );
  };
  return (
    <Link to={to} {...props} onClick={open}>
      {children}
    </Link>
  );
}
