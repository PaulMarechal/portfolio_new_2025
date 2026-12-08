import React, { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import GlassRefraction from "./GlassRefraction";

const links = [
  ["/", "Accueil"],
  ["/projets", "Projets"],
  ["/experience", "À propos"],
  ["/medias", "Médias"],
  ["/contact", "Contact"],
];
const mobileMenuQuery = "(max-width: 900px)";

export default function Header({ light, context, projectClose, pinned }) {
  const [open, setOpen] = useState(false);
  const [hasOpenedMenu, setHasOpenedMenu] = useState(false);
  const [mobile, setMobile] = useState(() => window.matchMedia(mobileMenuQuery).matches);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);
  const glass = useRef(null);
  const navigationId = useId();
  const inProject = Boolean(projectClose);
  const menu = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (inProject || pinned) return undefined;
    const update = () => setScrolled(window.scrollY > 32);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [inProject, pinned]);
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    if (!inProject) document.body.style.overflow = "hidden";
    menu.current?.querySelector("a")?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggle.current?.focus();
      }
      if (event.key === "Tab") {
        const items = [toggle.current, ...menu.current.querySelectorAll("a")];
        if (projectClose?.current) items.push(projectClose.current);
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      if (!inProject) document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [inProject, open, projectClose]);
  useEffect(() => {
    const query = window.matchMedia(mobileMenuQuery);
    const update = () => {
      setMobile(query.matches);
      if (!query.matches) setOpen(false);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return (
    <header
      className={`site-header ${inProject ? "project-site-header" : ""} ${light ? "is-light" : ""} ${pinned ? "is-pinned" : ""} ${scrolled && !pinned ? "is-scrolled" : ""} ${open ? "menu-is-open" : ""}`}
    >
      <div className={`site-header-glass liquid-glass ${light ? "is-light" : ""}`} ref={glass} aria-hidden="true">
        <GlassRefraction surface={glass} displacement={24} />
      </div>
      <Link to="/" className="wordmark" aria-label="Paul Maréchal — accueil">
        <span className="wordmark-initials" aria-hidden="true">
          PM<span className="wordmark-dot">.</span>
        </span>
        <span className="wordmark-full" aria-hidden="true">
          Paul Maréchal
        </span>
      </Link>
      {context ?? (
        <span className="header-note">FRONT-END & CREATIVE DEVELOPMENT</span>
      )}
      <button
        ref={toggle}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls={navigationId}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => {
          setHasOpenedMenu(true);
          setOpen((value) => !value);
        }}
      >
        <span />
        <span />
      </button>
      <nav
        ref={menu}
        id={navigationId}
        className={`main-navigation ${mobile ? "liquid-glass" : ""} ${open ? "is-open" : ""}`}
        style={{ "--menu-last-link-index": links.length - 1 }}
        inert={mobile && !open ? "" : undefined}
        aria-label="Navigation principale"
      >
        {mobile && hasOpenedMenu && <GlassRefraction surface={menu} displacement={20} />}
        {links.map(([path, label], index) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            style={{ "--menu-link-index": index }}
            onClick={() => setOpen(false)}
          >
            {label}
            <span className="nav-dot" aria-hidden="true" />
          </NavLink>
        ))}
        <p className="mobile-menu-foot">
          Paul Maréchal
          <br />
          Front-end · 3D · WebXR
        </p>
      </nav>
    </header>
  );
}
