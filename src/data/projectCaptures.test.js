import fs from "fs";
import path from "path";
import { projects } from "./projects";
import sources from "./projectCaptureSources.json";

const suppliedCounts = {
  aerobay: 10, catacombes: 13, "cv-3d": 8, devxr: 7, "devxr-cards": 3,
  "devxr-studio": 10, "ds-n8": 4, "sophie-marechal": 3,
  "matiere-en-mouvement": 4, "portfolio-immersif-2022": 4,
};
const galleryOf = (project) => project.showcase
  ? [...project.showcase.desktop, ...project.showcase.mobile]
  : project.gallery ?? [];

test("all 66 supplied screenshots remain accessible in the matching project gallery", () => {
  expect(sources).toHaveLength(66);
  expect(new Set(sources.map(({ source }) => source)).size).toBe(66);
  expect(new Set(sources.map(({ sha256 }) => sha256)).size).toBe(66);
  for (const [id, count] of Object.entries(suppliedCounts)) {
    const supplied = sources.filter(({ project }) => project === id);
    expect(supplied).toHaveLength(count);
    const gallery = galleryOf(projects.find((project) => project.id === id));
    for (const { image } of supplied) {
      const suffix = `/assets/images/projects/captures/${image}`;
      expect(gallery.filter((shot) => shot.image.endsWith(suffix))).toHaveLength(1);
      expect(fs.existsSync(path.join(process.cwd(), "public", suffix))).toBe(true);
    }
  }
});

test.each([['devxr', 7], ['devxr-studio', 10]])(
  "%s shows the supplied captures once, without appending older lookalikes",
  (id, count) => {
    const gallery = galleryOf(projects.find((project) => project.id === id));
    expect(gallery).toHaveLength(count);
    expect(new Set(gallery.map(({ image }) => image)).size).toBe(count);
    expect(gallery.every(({ image }) => image.includes(`/captures/${id}/`))).toBe(true);
  },
);
