import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import Medias from "./Medias";

let container;
let root;
let scrollPosition;

beforeEach(() => {
  jest.useFakeTimers();
  scrollPosition = 0;
  jest.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function () {
    const index = ["media-mac4ever", "media-numerama", "media-paris-zigzag"].indexOf(this.id);
    const top = index >= 0 ? 100 + index * 600 - scrollPosition : 0;
    return { top, bottom: top + 600, height: 600, width: 500, left: 0, right: 500 };
  });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => root.unmount());
  container.remove();
  jest.restoreAllMocks();
  jest.useRealTimers();
});

async function render() {
  await act(async () => root.render(<MemoryRouter><Medias /></MemoryRouter>));
}

async function scrollTo(position) {
  scrollPosition = position;
  await act(async () => {
    window.dispatchEvent(new Event("scroll"));
    jest.advanceTimersByTime(20);
  });
}

test("scrolling synchronizes the preview, its destination and the chapter index in both directions", async () => {
  await render();
  const selected = () => container.querySelector('.medias-chapter-nav [aria-current="location"]');
  const preview = () => container.querySelector(".medias-preview");
  expect(selected().getAttribute("href")).toBe("#media-mac4ever");
  expect(preview().href).toContain("mac4ever.com");

  await scrollTo(600);
  expect(selected().getAttribute("href")).toBe("#media-numerama");
  expect(preview().href).toContain("numerama.com");
  expect(container.querySelector(".medias-preview-images .is-active").src).toContain("numerama.webp");

  await scrollTo(1250);
  expect(selected().getAttribute("href")).toBe("#media-paris-zigzag");
  expect(preview().href).toContain("pariszigzag.fr");
  expect(container.querySelector(".medias-page").style.getPropertyValue("--reading-progress")).toBe("1");

  await scrollTo(0);
  expect(selected().getAttribute("href")).toBe("#media-mac4ever");
  expect(preview().href).toContain("mac4ever.com");
});

test("chapter anchors and article links remain available with reduced motion", async () => {
  jest.spyOn(window, "matchMedia").mockImplementation((query) => ({
    matches: query === "(prefers-reduced-motion: reduce)",
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }));
  await render();
  for (const link of container.querySelectorAll(".medias-chapter-nav a")) {
    expect(container.querySelector(link.getAttribute("href"))).not.toBeNull();
  }
  expect(container.querySelectorAll('.medias-chapter .medias-read-link')).toHaveLength(3);
  expect(container.querySelector('[data-medias-reveal="pending"]')).toBeNull();
  await scrollTo(600);
  expect(container.querySelector(".medias-preview").href).toContain("numerama.com");
});
