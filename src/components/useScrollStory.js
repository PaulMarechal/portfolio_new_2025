import { useEffect, useRef, useState } from "react";

const clamp = (value) => Math.max(0, Math.min(1, value));

export default function useScrollStory(reducedMotion) {
  const homeRef = useRef(null);
  const story = useRef({ heroProgress: 0, galleryExit: 0 });
  const [chapter, setChapter] = useState("signature");

  useEffect(() => {
    const home = homeRef.current;
    if (!home) return undefined;
    const sections = [...home.querySelectorAll("[data-chapter]")];
    let frame;
    const update = () => {
      frame = null;
      const height = window.innerHeight;
      let nearest = sections[0]?.dataset.chapter;
      let distance = Infinity;
      // Read all bounds before changing styles to avoid repeated layout flushes.
      const bounds = sections.map((section) => section.getBoundingClientRect());
      const root = home.getBoundingClientRect();
      sections.forEach((section, index) => {
        const rect = bounds[index];
        const progress = reducedMotion
          ? 1
          : clamp((height - rect.top) / (height * 0.8));
        section.style.setProperty("--chapter-enter", progress.toFixed(4));
        const centerDistance = Math.abs(
          rect.top + Math.min(rect.height, height) * 0.5 - height * 0.5,
        );
        if (centerDistance < distance) {
          distance = centerDistance;
          nearest = section.dataset.chapter;
        }
        if (section.dataset.chapter === "signature") {
          story.current.heroProgress = reducedMotion
            ? 0
            : clamp(-rect.top / Math.max(1, rect.height * 0.8));
          home.style.setProperty(
            "--hero-progress",
            story.current.heroProgress.toFixed(4),
          );
        }
        if (section.dataset.chapter === "collection") {
          story.current.galleryExit = reducedMotion
            ? 0
            : clamp((height * 0.22 - rect.bottom) / (height * 0.65));
        }
      });
      const pageProgress = clamp(-root.top / Math.max(1, root.height - height));
      home.style.setProperty("--page-progress", pageProgress.toFixed(4));
      setChapter((current) => (current === nearest ? current : nearest));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    const resize =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(schedule);
    resize?.observe(home);
    return () => {
      cancelAnimationFrame(frame);
      resize?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [reducedMotion]);

  return { homeRef, story, chapter };
}
