import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  BrowserRouter,
  Link,
  matchPath,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import { projects } from "./data/projects";
import { Arrow, useReducedMotion } from "./components/Primitives";
import Header from "./components/Header";
import Home from "./components/Home";
import ProjectDetail, { ProjectNotFound } from "./components/ProjectDetail";
import "./App.css";

const Projects = lazy(() => import("./components/Projects"));
const Experience = lazy(() => import("./components/Experience"));
const Medias = lazy(() => import("./components/Medias"));
const Contact = lazy(() => import("./components/Contact"));
function ScrollRestoration({ location, navigationType }) {
  const { key, hash, pathname } = location ?? {};
  const positions = useRef(new Map());
  const restoredKey = useRef(null);
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (!pathname) return undefined;
    const focusNewPage =
      previousPath.current !== pathname && navigationType !== "POP";
    previousPath.current = pathname;
    const main = document.getElementById("main-content");
    let observer;
    const focusHeading = () => {
      const heading = main.querySelector("h1");
      if (!heading) return false;
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
      return true;
    };
    if ("scrollRestoration" in window.history)
      window.history.scrollRestoration = "manual";
    const saved =
      navigationType === "POP" ? positions.current.get(key) : undefined;
    const frame = requestAnimationFrame(() => {
      if (restoredKey.current === key) return;
      restoredKey.current = key;
      if (saved !== undefined || !hash) {
        window.scrollTo({ top: saved ?? 0, behavior: "instant" });
      }

      let pendingAnchor = saved === undefined && Boolean(hash);
      let pendingFocus = focusNewPage;
      const restoreContent = () => {
        if (pendingAnchor) {
          const target = document.getElementById(hash.slice(1));
          target?.scrollIntoView();
          pendingAnchor = !target && Boolean(main.querySelector(".page-loading"));
        }
        if (pendingFocus) pendingFocus = !focusHeading();
        return !pendingAnchor && !pendingFocus;
      };

      if (!restoreContent()) {
        observer = new MutationObserver(() => {
          if (restoreContent()) observer.disconnect();
        });
        observer.observe(main, {
          childList: true,
          subtree: true,
        });
      }
    });
    const remember = () => positions.current.set(key, window.scrollY);
    window.addEventListener("scroll", remember, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", remember);
    };
  }, [key, hash, pathname, navigationType]);
  return null;
}

function Footer() {
  return (
    <footer className="site-footer">
      <Link to="/" className="footer-brand">
        PM.
      </Link>
      <p>Des interfaces qui se vivent.</p>
      <span>© {new Date().getFullYear()} Paul Maréchal</span>
      <a href="#main-content">
        En haut <Arrow direction="up" />
      </a>
    </footer>
  );
}
function NotFound() {
  return (
    <section className="not-found page-shell">
      <span className="eyebrow">404 / HORS CHAMP</span>
      <h1>
        Changeons
        <br />
        de perspective.
      </h1>
      <p>Cette page n’existe plus. La collection vous attend.</p>
      <Link className="text-link" to="/projets">
        Explorer les projets <Arrow />
      </Link>
    </section>
  );
}
function Portfolio() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const projectId = matchPath("/projets/:id", location.pathname)?.params.id;
  const project = projects.find((item) => item.id === projectId);
  const background = project ? location.state?.projectBackground : undefined;
  const pageLocation = project ? background : location;
  const collection = pageLocation?.pathname === "/projets";
  const light = Boolean(
    pageLocation &&
      !collection &&
      !["/", "/contact", "/experience", "/medias"].includes(pageLocation.pathname),
  );
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);
  useEffect(() => {
    const title =
      project?.title ||
      {
        "/projets": "Projets",
        "/experience": "À propos",
        "/medias": "Médias",
        "/contact": "Contact",
      }[location.pathname];
    document.title = `${title ? `${title} — ` : ""}Paul Maréchal · Front-end, 3D & WebXR`;
  }, [location.pathname, project]);
  return (
    <div className={`portfolio ${light ? "theme-light" : "theme-dark"}`}>
      <ScrollRestoration
        location={pageLocation}
        navigationType={navigationType}
      />
      {project && <ProjectDetail project={project} background={background} />}
      {pageLocation && (
        <>
          <a className="skip-link" href="#main-content">
            Aller au contenu
          </a>
          <Header light={light} pinned={collection} />
          <main id="main-content" tabIndex={-1}>
            <Suspense
              fallback={
                <div className="page-loading" role="status">
                  Un instant…
                </div>
              }
            >
              <Routes location={pageLocation}>
                <Route
                  path="/"
                  element={
                    <Home
                      activeIndex={activeIndex}
                      setActiveIndex={setActiveIndex}
                      reducedMotion={reducedMotion}
                    />
                  }
                />
                <Route path="/projets" element={<Projects />} />
                <Route
                  path="/projets/terrasse-3d"
                  element={<Navigate to="/projets/leon-cyprien" replace />}
                />
                <Route
                  path="/projets/site-3d"
                  element={<Navigate to="/projets/matiere-en-mouvement" replace />}
                />
                <Route
                  path="/projets/portfolio-home-2022"
                  element={<Navigate to="/projets/matiere-en-mouvement" replace />}
                />
                <Route path="/projets/:id" element={<ProjectNotFound />} />
                <Route
                  path="/experience"
                  element={<Experience reducedMotion={reducedMotion} />}
                />
                <Route path="/medias" element={<Medias />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
export default function App() {
  return (
    <BrowserRouter basename={process.env.PUBLIC_URL || "/"}>
      <Portfolio />
    </BrowserRouter>
  );
}
