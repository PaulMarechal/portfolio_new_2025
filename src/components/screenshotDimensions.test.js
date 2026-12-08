import { layoutScreenshots, screenshotTrackPosition } from "./screenshotDimensions";

const formats = [{ width: 1490, height: 1160 }, { width: 1490, height: 704 }, { width: 408, height: 867 }];
const captures = Array.from({ length: 12 }, (_, item) => formats[item % formats.length]);

test.each([5, 18])("frames fit full images while preserving the original track at viewport width %s", (width) => {
  const layout = layoutScreenshots(captures, width);
  const spacing = width * (width < 10 ? 1 / 2 : 1 / 3);
  expect(layout.spacing).toBe(spacing);
  layout.sizes.forEach(([w, h], item) => {
    expect(w / h).toBeCloseTo(captures[item].width / captures[item].height);
    expect(w).toBeLessThanOrEqual((spacing - 0.8) * 1.12);
    expect(h).toBeLessThanOrEqual(5.60001);
    expect(Math.abs(w - (spacing - 0.8) * 1.12) < 0.00001 || Math.abs(h - 5.6) < 0.00001).toBe(true);
  });
  const otherFormats = layoutScreenshots(captures.map(() => ({ width: 100, height: 100 })), width);
  for (const position of [-0.3, 0, 0.4, 3.8, 12.1]) {
    captures.forEach((_, item) => {
      expect(screenshotTrackPosition(position, item, layout))
        .toBe(screenshotTrackPosition(position, item, otherFormats));
    });
  }
});

test("perspective makes front images travel faster than back images", () => {
  const layout = layoutScreenshots(captures, 18);
  const speeds = [0, 1, 2].map((item) => {
    const travel = Math.abs(screenshotTrackPosition(0.2, item, layout) - screenshotTrackPosition(0.1, item, layout));
    return travel * 5 / (5 - ((item + 1) % 3 - 1));
  });
  expect(speeds[1]).toBeGreaterThan(speeds[0]);
  expect(speeds[0]).toBeGreaterThan(speeds[2]);
  expect(speeds[1] / speeds[2]).toBeCloseTo(1.5);
});

test("the infinite track is continuous across forward and backward seams", () => {
  const layout = layoutScreenshots(captures, 18);
  for (const position of [-24.25, -0.001, 0, 0.001, 11.999, 12, 12.001]) {
    expect(screenshotTrackPosition(position, 0, layout))
      .toBeCloseTo(screenshotTrackPosition(position + 12, 0, layout));
  }
  for (const item of [0, 1, 11]) {
    expect(Math.abs(screenshotTrackPosition(-0.001, item, layout) - screenshotTrackPosition(0.001, item, layout)))
      .toBeLessThan(0.1);
  }
});
