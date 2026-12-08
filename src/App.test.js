import React, { act } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { projects } from "./data/projects";

jest.mock("./components/OpticalScene", () => ({
  __esModule: true,
  default: () => null,
}));

jest.mock("./components/ScreenshotScene", () => ({
  __esModule: true,
  default: () => null,
}));

let container;
let root;

async function renderAt(path = "/") {
  window.history.replaceState({}, "", `/portfolio${path}`);
  await act(async () => {
    root.render(<App />);
  });
}
async function click(element) {
  expect(element).not.toBeNull();
  await act(async () => {
    element.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true }),
    );
  });
}
function button(label) {
  return [...container.querySelectorAll("button")].find(
    (item) =>
      item.textContent.trim().startsWith(label) ||
      item.getAttribute("aria-label") === label,
  );
}

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});
afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  jest.restoreAllMocks();
});

test("keeps the complete collection and filters without losing project destinations", async () => {
  await renderAt("/projets");
  expect(container.querySelector(".portfolio.theme-dark .site-header.is-pinned")).not.toBeNull();
  expect(container.querySelectorAll(".project-card").length).toBe(12);
  expect(new Set(projects.map((project) => project.id)).size).toBe(12);
  for (const project of projects) {
    expect(
      container.querySelector(`a[href="/portfolio/projets/${project.id}"]`),
    ).not.toBeNull();
  }
  const dsCapture = container.querySelector('a[href="/portfolio/projets/ds-n8"] img');
  expect(dsCapture.getAttribute("src")).toContain("/ds-n8/couverture-640.webp");
  expect([dsCapture.width, dsCapture.height]).toEqual([900, 1952]);
  await click(button("3D & XR"));
  expect(container.querySelectorAll(".project-card").length).toBe(
    projects.filter((project) => project.category === "3D & XR").length,
  );
  await click(button("Tous"));
  expect(container.querySelectorAll(".project-card").length).toBe(12);
});

test("the collection uses vertical wheel input only over the cylinder", async () => {
  await renderAt("/projets");
  const card = container.querySelector(".project-card[data-active] img");
  const intro = container.querySelector(".collection-intro");
  const nextPrint = container.querySelector('a[href="/portfolio/projets/devxr"] .cylinder-print');
  const activeTitle = () => container.querySelector(".cylinder-project h2").textContent;
  const activeCard = () => container.querySelector(".project-card[data-active]");

  jest.useFakeTimers();
  try {
    const wheel = async (target, options) => {
      const event = new WheelEvent("wheel", {
        bubbles: true,
        cancelable: true,
        ...options,
      });
      await act(async () => target.dispatchEvent(event));
      return event.defaultPrevented;
    };
    const advance = async (milliseconds) => act(async () => jest.advanceTimersByTime(milliseconds));
    const nextAngle = () => parseFloat(nextPrint.closest(".project-card").style.getPropertyValue("--orbit-angle"));

    expect(await wheel(intro, { deltaY: 120 })).toBe(false);
    expect(await wheel(card, { deltaY: 120, ctrlKey: true })).toBe(false);
    expect(activeTitle()).toBe(projects[0].title);
    expect(activeCard().hasAttribute("data-face-on")).toBe(true);

    expect(await wheel(card, { deltaY: 1, deltaMode: 1 })).toBe(true);
    await advance(48);
    expect(parseFloat(activeCard().style.getPropertyValue("--orbit-lean"))).toBeGreaterThan(0);
    expect(activeCard().hasAttribute("data-face-on")).toBe(false);
    await advance(192);
    const early = nextAngle();
    await advance(80);
    const middle = nextAngle();
    await advance(80);
    const late = nextAngle();
    expect(middle - late).toBeGreaterThan(0);
    expect(early - middle).toBeGreaterThan(middle - late);
    await advance(300);
    expect(activeTitle()).toBe(projects[1].title);
    expect(activeCard().hasAttribute("data-face-on")).toBe(true);
    expect(activeCard().style.getPropertyValue("--orbit-angle")).toBe("0rad");
    expect(activeCard().style.getPropertyValue("--orbit-bend")).toBe("0");
    expect(activeCard().querySelector(".cylinder-print")).toBe(nextPrint);

    expect(await wheel(card, { deltaY: -120 })).toBe(true);
    await advance(48);
    expect(parseFloat(activeCard().style.getPropertyValue("--orbit-lean"))).toBeLessThan(0);
    await advance(652);
    expect(activeTitle()).toBe(projects[0].title);
    expect(activeCard().hasAttribute("data-face-on")).toBe(true);
  } finally {
    jest.useRealTimers();
  }
});

test.each([
  [16, 60, 2],
  [120, 60, 1],
  [16, 96, 1],
])("a swipe released after %dms at x=%d settles flat on the expected project", async (releaseDelay, endX, index) => {
  await renderAt("/projets");
  const stage = container.querySelector(".cylinder-stage");
  const activeCard = () => container.querySelector(".project-card[data-active]");

  jest.useFakeTimers();
  try {
    const pointer = async (type, x) => {
      const event = new MouseEvent(type, {
        bubbles: true,
        button: 0,
        clientX: x,
        clientY: 200,
      });
      Object.assign(event, { pointerId: 1, pointerType: "touch", isPrimary: true });
      await act(async () => stage.dispatchEvent(event));
    };
    const advance = async (milliseconds) => act(async () => jest.advanceTimersByTime(milliseconds));

    await pointer("pointerdown", 240);
    await advance(32);
    await pointer("pointermove", 140);
    await advance(32);
    await pointer("pointermove", endX);
    await advance(releaseDelay);
    await pointer("pointerup", endX);
    await advance(48);
    expect(activeCard().hasAttribute("data-face-on")).toBe(false);

    await advance(700);
    expect(activeCard().getAttribute("href")).toBe(`/portfolio/projets/${projects[index].id}`);
    expect(activeCard().hasAttribute("data-face-on")).toBe(true);
    expect(activeCard().style.getPropertyValue("--orbit-angle")).toBe("0rad");
    expect(activeCard().querySelector(".cylinder-card-action.liquid-glass")).not.toBeNull();
  } finally {
    jest.useRealTimers();
  }
});

test.each(["site-3d", "portfolio-home-2022"])(
  "the %s link opens Portail paulmarechal.xyz",
  async (id) => {
    await renderAt(`/projets/${id}`);
    expect(window.location.pathname).toBe("/portfolio/projets/matiere-en-mouvement");
    expect(container.querySelector("h1").textContent).toBe("Portail paulmarechal.xyz");
  },
);

test("the Terrasse 3D link opens the consolidated Léon et Cyprien project", async () => {
  await renderAt("/projets/terrasse-3d");
  expect(window.location.pathname).toBe("/portfolio/projets/leon-cyprien");
  expect(container.querySelector("h1").textContent).toBe("Léon et Cyprien");
  expect(
    container.querySelector(".detail-hero-image img").getAttribute("src"),
  ).toContain("projects/terrasse-3d.webp");
});

test("gallery wraps, selects Studio and opens the matching case study", async () => {
  await renderAt();
  await click(button("Projet précédent"));
  expect(container.querySelector(".active-project h3").textContent).toBe(
    projects[projects.length - 1].title,
  );
  await click(button("Sélectionner DevXR Studio"));
  const caption = container.querySelector(".active-project");
  expect(caption.textContent).toBe("DevXR Studio");
  const opener = caption.querySelector("h3 a");
  await click(opener);
  const dialog = container.querySelector("dialog");
  expect(dialog.open).toBe(true);
  expect(
    [...dialog.querySelectorAll(".main-navigation a")].map((link) => link.getAttribute("href")),
  ).toEqual([
    "/portfolio",
    "/portfolio/projets",
    "/portfolio/experience",
    "/portfolio/medias",
    "/portfolio/contact",
  ]);
  expect(container.querySelector("h1").textContent).toBe("DevXR Studio");
  expect(
    container.querySelector(".detail-hero-image img").getAttribute("src"),
  ).toContain("/devxr-studio/couverture.webp");
  const restored = new Promise((resolve) =>
    window.addEventListener("popstate", resolve, { once: true }),
  );
  await act(async () => {
    button("Fermer le projet").click();
    await restored;
  });
  expect(window.location.pathname).toBe("/portfolio/");
  expect(container.querySelector("dialog")).toBeNull();
  expect(container.querySelector(".active-project")).toBe(caption);
  expect(document.activeElement).toBe(opener);
});

test("mobile navigation closes with Escape and restores focus and page scrolling", async () => {
  const matchMedia = window.matchMedia;
  jest.spyOn(window, "matchMedia").mockImplementation((query) => ({
    ...matchMedia(query),
    matches: query === "(max-width: 900px)",
  }));
  await renderAt();
  const toggle = button("Ouvrir le menu");
  const navigation = container.querySelector(".main-navigation");
  expect(navigation.hasAttribute("inert")).toBe(true);
  await click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  expect(navigation.hasAttribute("inert")).toBe(false);
  expect(document.body.style.overflow).toBe("hidden");
  await act(async () =>
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    ),
  );
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(navigation.hasAttribute("inert")).toBe(true);
  expect(navigation.classList.contains("liquid-glass")).toBe(true);
  expect(document.activeElement).toBe(toggle);
  expect(document.body.style.overflow).not.toBe("hidden");
});

test("closing a gallery project shares the original card as the destination", async () => {
  await renderAt();
  const poster = container.querySelector(".gallery-transition-poster");
  await click(container.querySelector(".active-project h3 a"));
  const transition = jest.fn((update) => {
    expect(container.querySelector(".project-dialog-current img").style.viewTransitionName).toBe("project-visual");
    const done = update();
    expect(poster.style.viewTransitionName).toBe("project-visual");
    return { ready: done, updateCallbackDone: done, finished: done };
  });
  document.startViewTransition = transition;
  try {
    const restored = new Promise((resolve) =>
      window.addEventListener("popstate", resolve, { once: true }),
    );
    await act(async () => {
      button("Fermer le projet").click();
      await restored;
    });
    expect(transition).toHaveBeenCalledTimes(1);
    expect(container.querySelector("dialog")).toBeNull();
    expect(poster.style.viewTransitionName).toBe("");
  } finally {
    delete document.startViewTransition;
  }
});

test("the project menu handles Escape before the dialog and links to other pages", async () => {
  await renderAt("/projets/devxr-studio");
  const dialog = container.querySelector("dialog");
  const toggle = dialog.querySelector(".menu-toggle");
  const header = dialog.querySelector(".project-site-header");
  expect(header.nextElementSibling).toBe(button("Fermer le projet"));
  await click(toggle);
  const escape = new KeyboardEvent("keydown", {
    key: "Escape",
    bubbles: true,
    cancelable: true,
  });
  await act(async () => document.activeElement.dispatchEvent(escape));
  expect(escape.defaultPrevented).toBe(true);
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(dialog.open).toBe(true);
  expect(document.body.style.overflow).toBe("hidden");

  await click(
    dialog.querySelector('.main-navigation a[href="/portfolio/projets"]'),
  );
  expect(container.querySelector("dialog")).toBeNull();
  expect(container.querySelectorAll(".project-card")).toHaveLength(projects.length);
  expect(document.body.style.overflow).toBe("");
});

test("gallery wheel loops in both directions and releases on Escape", async () => {
  await renderAt();
  const stage = container.querySelector(".immersive-stage");
  stage.getBoundingClientRect = () => ({ top: 100, bottom: 500 });
  const active = () => container.querySelector(".active-project h3").textContent;
  const wheel = async (options) => {
    const event = new WheelEvent("wheel", {
      bubbles: true,
      cancelable: true,
      ...options,
    });
    await act(async () => stage.dispatchEvent(event));
    return event.defaultPrevented;
  };

  expect(await wheel({ deltaX: -420 })).toBe(true);
  expect(active()).toBe(projects[projects.length - 1].title);
  expect(await wheel({ deltaX: 420 })).toBe(true);
  expect(active()).toBe(projects[0].title);
  expect(await wheel({ deltaY: 200 })).toBe(true);
  expect(active()).toBe(projects[1].title);
  expect(await wheel({ deltaY: 200, ctrlKey: true })).toBe(false);
  expect(active()).toBe(projects[1].title);

  stage.focus();
  await act(async () => stage.dispatchEvent(
    new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
  ));
  expect(await wheel({ deltaY: 200 })).toBe(false);
  expect(active()).toBe(projects[1].title);
});

test.each(["/", "/projets"])("opening from %s captures the source frame and releases it before capturing the dialog", async (path) => {
  let captured;
  const transition = jest.fn((update) => {
    const moving = document.querySelector(".is-travelling");
    expect(moving.style.viewTransitionName).toBe("project-visual");
    if (path === "/") {
      expect(moving.classList.contains("project-transition-source")).toBe(true);
      expect(moving.style.left).toBe("31.25px");
      expect(moving.style.top).toBe("112.75px");
      expect(moving.style.width).toBe("850.5px");
      expect(container.querySelector(".gallery-transition-poster").style.viewTransitionName || "").toBe("");
    }
    captured = Promise.resolve(update()).then(() => {
      expect(container.querySelector("dialog").open).toBe(true);
      expect(document.querySelector(".project-transition-source")).toBeNull();
    });
    return {
      ready: captured,
      updateCallbackDone: captured,
      finished: captured,
    };
  });
  document.startViewTransition = transition;
  try {
    await renderAt(path);
    if (path === "/") {
      await click(button("Sélectionner DevXR Studio"));
      container.querySelector(".gallery-transition-poster").getBoundingClientRect = () => ({
        left: 31.25, top: 112.75, width: 850.5, height: 425.25,
      });
    }
    await click(
      container.querySelector('a[href="/portfolio/projets/devxr-studio"]'),
    );
    await captured;
    expect(transition).toHaveBeenCalledTimes(1);
    expect(container.querySelector("h1").textContent).toBe("DevXR Studio");
    expect(container.querySelector("dialog").hasAttribute("data-shared-transition")).toBe(true);
    const restored = new Promise((resolve) =>
      window.addEventListener("popstate", resolve, { once: true }),
    );
    await act(async () => {
      container.querySelector("dialog").dispatchEvent(
        new Event("cancel", { bubbles: true, cancelable: true }),
      );
      await restored;
    });
    expect(window.location.pathname).toBe(`/portfolio${path}`);
    expect(container.querySelector("dialog")).toBeNull();
  } finally {
    delete document.startViewTransition;
  }
});

test.each(["decoded", "failed", "timeout"])("opening waits for the cover without blocking navigation when it is %s", async (result) => {
  const originalDecode = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "decode");
  let complete;
  let fail;
  let finished;
  let captured = false;
  const decode = jest.fn(() => new Promise((resolve, reject) => {
    complete = resolve;
    fail = reject;
  }));
  Object.defineProperty(HTMLImageElement.prototype, "decode", { configurable: true, value: decode });
  document.startViewTransition = (update) => {
    finished = Promise.resolve(update()).then(() => { captured = true; });
    return { ready: finished, updateCallbackDone: finished, finished };
  };
  try {
    await renderAt("/projets");
    await click(container.querySelector('a[href="/portfolio/projets/sophie-marechal"]'));
    expect(container.querySelector("dialog").open).toBe(true);
    expect(decode).toHaveBeenCalledTimes(1);
    expect(captured).toBe(false);
    expect(container.querySelector(".detail-cover [data-parallax-opening]")).not.toBeNull();
    await act(async () => {
      if (result === "decoded") complete();
      if (result === "failed") fail(new Error("Image unavailable"));
      await finished;
    });
    expect(captured).toBe(true);
    expect(document.documentElement.classList.contains("project-transition-active")).toBe(false);
  } finally {
    delete document.startViewTransition;
    if (originalDecode) Object.defineProperty(HTMLImageElement.prototype, "decode", originalDecode);
    else delete HTMLImageElement.prototype.decode;
  }
});

test("cancelling a horizontal gesture keeps its current position without throwing inertia", async () => {
  await renderAt();
  const stage = container.querySelector(".immersive-stage");
  await act(async () =>
    stage.dispatchEvent(
      new MouseEvent("pointerdown", {
        button: 0,
        clientX: 250,
        clientY: 250,
        bubbles: true,
      }),
    ),
  );
  await act(async () =>
    stage.dispatchEvent(
      new MouseEvent("pointermove", {
        clientX: 600,
        clientY: 252,
        bubbles: true,
        cancelable: true,
      }),
    ),
  );
  const active = () => container.querySelector(".active-project h3").textContent;
  const beforeCancel = active();
  expect(beforeCancel).toBe(projects[projects.length - 1].title);
  await act(async () =>
    stage.dispatchEvent(new MouseEvent("pointercancel", { bubbles: true })),
  );
  expect(active()).toBe(beforeCancel);
});

test("archives remain readable without linking to unavailable project websites", async () => {
  const archived = projects.find(
    (project) => project.archiveUrl && !project.url,
  );
  await renderAt(`/projets/${archived.id}`);
  expect(container.querySelector("h1").textContent).toBe(archived.title);
  expect(
    container.querySelector('.project-detail-heading a[target="_blank"]'),
  ).toBeNull();
  expect(container.querySelector(".detail-lead").textContent).toContain(
    archived.description,
  );
});

test("the chapter buttons focus the section and respect reduced motion", async () => {
  const matchMedia = window.matchMedia;
  jest.spyOn(window, "matchMedia").mockImplementation((query) => ({
    ...matchMedia(query),
    matches: query === "(prefers-reduced-motion: reduce)",
  }));
  await renderAt("/projets/sophie-marechal");
  const scroll = container.querySelector(".project-dialog-scroll");
  const captures = container.querySelector("#detail-media");
  const header = container.querySelector(".project-site-header");
  Object.defineProperty(header, "offsetHeight", { value: 62 });
  captures.getBoundingClientRect = () => ({ top: 400 });
  scroll.scrollTo = jest.fn();
  window.scrollTo.mockClear();
  expect(button("Aperçu").getAttribute("aria-current")).toBe("location");
  expect(button("Captures").getAttribute("aria-controls")).toBe(captures.id);

  await click(button("Captures"));
  expect(document.activeElement).toBe(captures.querySelector("h2"));
  expect(scroll.scrollTo).toHaveBeenCalledWith({ top: 318, behavior: "instant" });
  expect(window.scrollTo).not.toHaveBeenCalled();
});

test.each(projects)("the $title detail has a reachable chapter with an enlargeable capture", async (project) => {
  await renderAt(`/projets/${project.id}`);
  const media = container.querySelector("#detail-media");
  expect(button("Captures").getAttribute("aria-controls")).toBe(media.id);
  expect(media.querySelector('a[aria-label^="Agrandir la capture"]')).not.toBeNull();
});

test("the screenshot gallery loops with the caption and enlargement link in sync", async () => {
  const matchMedia = window.matchMedia;
  jest.spyOn(window, "matchMedia").mockImplementation((query) => ({
    ...matchMedia(query),
    matches: query === "(prefers-reduced-motion: reduce)",
  }));
  await renderAt("/projets/sophie-marechal");
  const cover = container.querySelector(".detail-cover");
  expect(cover.querySelector("img").getAttribute("src")).toContain("/sophie-marechal/couverture.webp");

  const gallery = container.querySelector(".detail-screenshot-loop");
  const viewport = gallery.querySelector(".detail-loop-viewport");
  const label = () => gallery.querySelector("figcaption span").textContent;
  const paint = async () => act(async () => {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  });
  expect(label()).toBe("Accueil 2026 · Ordinateur");
  expect(gallery.querySelector("figcaption a").getAttribute("href"))
    .toContain("/sophie-marechal/couverture.webp");

  await click(button("Capture précédente"));
  await paint();
  expect(label()).toBe("Compétences · Mobile");
  expect(gallery.querySelector("figcaption a").getAttribute("href"))
    .toContain("sophie-refonte-competences-mobile.webp");
  await click(button("Capture suivante"));
  await paint();
  expect(label()).toBe("Accueil 2026 · Ordinateur");

  const wheel = (deltaY, options = {}) => {
    const event = new WheelEvent("wheel", { deltaY, bubbles: true, cancelable: true, ...options });
    viewport.dispatchEvent(event);
    return event.defaultPrevented;
  };
  expect(document.activeElement).not.toBe(viewport);
  expect(wheel(35, { ctrlKey: true })).toBe(false);
  expect(wheel(35)).toBe(true);
  await paint();
  const firstSlide = viewport.querySelector(".detail-loop-slide");
  const shifted = firstSlide.style.getPropertyValue("--detail-loop-x");
  expect(Number.parseFloat(shifted)).toBeLessThan(0);
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 160));
  });
  expect(firstSlide.style.getPropertyValue("--detail-loop-x")).toBe(shifted);
  expect(wheel(900)).toBe(true);
  await paint();
  expect(label()).toBe("Accueil 2025 · Ordinateur");
  expect(gallery.querySelector("figcaption a").getAttribute("href"))
    .toContain("sophiemarechal_avocat.webp");

  const escape = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });
  await act(async () => document.activeElement.dispatchEvent(escape));
  expect(escape.defaultPrevented).toBe(true);
  expect(wheel(900)).toBe(false);
  viewport.dispatchEvent(new MouseEvent("pointerleave"));
  expect(wheel(900)).toBe(true);
  await paint();
  expect(label()).toBe("Compétences · Ordinateur");

  // The 2025 capture already belongs to this gallery; do not repeat it below.
  expect(container.querySelector("#detail-media details")).toBeNull();
});

test("the capture scene waits until visible while its navigation already works", async () => {
  const previousObserver = global.IntersectionObserver;
  let reveal;
  const disconnect = jest.fn();
  global.IntersectionObserver = class {
    constructor(callback) { reveal = callback; }
    observe() {}
    disconnect() { disconnect(); }
  };
  try {
    await renderAt("/projets/sophie-marechal");
    expect(container.querySelector(".detail-loop-webgl")).toBeNull();
    expect(button("Capture suivante").disabled).toBe(false);
    await act(async () => reveal([{ isIntersecting: false }]));
    expect(container.querySelector(".detail-loop-webgl")).toBeNull();
    await act(async () => reveal([{ isIntersecting: true }]));
    expect(container.querySelector(".detail-loop-webgl")).not.toBeNull();
    expect(disconnect).toHaveBeenCalled();
  } finally {
    if (previousObserver) global.IntersectionObserver = previousObserver;
    else delete global.IntersectionObserver;
  }
});

test("cover starts aligned with the opening snapshot, then moves with scroll independently of its caption", async () => {
  const matchMedia = window.matchMedia;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  jest.spyOn(window, "matchMedia").mockImplementation((query) =>
    query === motion.media ? motion : matchMedia(query),
  );
  await renderAt("/projets/sophie-marechal");
  const viewport = container.querySelector(".project-dialog-scroll");
  Object.defineProperty(viewport, "clientHeight", { value: 600 });
  viewport.getBoundingClientRect = () => ({ top: 70 });
  const frame = container.querySelector(".detail-cover [data-project-depth]");
  frame.getBoundingClientRect = () => {
    const top = 570 - viewport.scrollTop;
    return { top, bottom: top + 200, height: 200 };
  };
  expect(frame.nextElementSibling.tagName).toBe("FIGCAPTION");

  const scrollTo = async (top) => {
    await act(async () => {
      viewport.scrollTop = top;
      viewport.dispatchEvent(new Event("scroll"));
      await new Promise((resolve) => requestAnimationFrame(resolve));
    });
    return frame.style.getPropertyValue("--detail-depth-position");
  };
  expect(await scrollTo(0)).toBe("0.00px");
  expect(await scrollTo(600)).toBe("14.00px");
  motion.matches = true;
  expect(await scrollTo(0)).toBe("0px");
});

test("contact preserves a failed message and confirms success after retry without a real request", async () => {
  const fetchMock = jest
    .fn()
    .mockResolvedValueOnce({ ok: false, json: async () => ({ errors: [] }) })
    .mockResolvedValueOnce({ ok: true });
  global.fetch = fetchMock;
  await renderAt("/contact");
  const form = container.querySelector("form");
  form.elements.name.value = "Test portfolio";
  form.elements.email.value = "test@example.com";
  form.elements.message.value = "Un projet de test qui ne sera pas envoyé.";
  await act(async () =>
    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    ),
  );
  expect(container.querySelector('[role="alert"]').textContent).toContain(
    "L’envoi n’a pas abouti",
  );
  expect(form.elements.message.value).toBe(
    "Un projet de test qui ne sera pas envoyé.",
  );
  await act(async () =>
    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    ),
  );
  expect(
    container.querySelector(".contact-feedback-success").textContent,
  ).toContain("Merci pour votre message");
  expect(fetchMock).toHaveBeenCalledTimes(2);
});
