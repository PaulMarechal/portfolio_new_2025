export function wrapProjectIndex(index, count) {
  return ((index % count) + count) % count;
}

export function projectOffset(from, to, count) {
  const half = Math.floor(count / 2);
  return wrapProjectIndex(to - from + half, count) - half;
}

export const galleryRadius = 3;
