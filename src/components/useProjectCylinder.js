import { useCallback, useEffect, useRef, useState } from "react";

const wrap = (value, count) => ((value % count) + count) % count;
const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));
const glideDamping = 15;

export function projectOffset(index, position, count) {
  return wrap(index - position + count / 2, count) - count / 2;
}

export default function useProjectCylinder(count, reducedMotion) {
  const viewport = useRef(null);
  const positionRef = useRef(0);
  const leanRef = useRef(0);
  const target = useRef(0);
  const animation = useRef();
  const wheelEnd = useRef();
  const inertia = useRef(null);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const [{ position, lean }, setMotion] = useState({ position: 0, lean: 0 });
  const [settledIndex, setSettledIndex] = useState(0);
  const [dragging, setDragging] = useState(false);

  const update = useCallback((next, nextLean = 0) => {
    positionRef.current = next;
    leanRef.current = nextLean;
    setMotion({ position: next, lean: nextLean });
  }, []);

  const followInput = useCallback((next) => {
    const impulse = clamp((next - positionRef.current) * 8, 1);
    update(next, leanRef.current * 0.3 + impulse * 0.7);
  }, [update]);

  const stop = useCallback(() => {
    cancelAnimationFrame(animation.current);
    clearTimeout(wheelEnd.current);
    inertia.current = null;
  }, []);

  const snap = useCallback((next, immediate = false) => {
    stop();
    target.current = next;
    const from = positionRef.current;
    const fromLean = leanRef.current;
    const travel = next - from;
    const finish = () => {
      update(next);
      setSettledIndex(wrap(next, count));
    };
    if (reducedMotion || immediate || (Math.abs(travel) < 0.001 && Math.abs(fromLean) < 0.001)) {
      finish();
      return;
    }

    const start = performance.now();
    const duration = 360 + Math.min(160, Math.abs(travel) * 64);
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      if (progress >= 1) {
        finish();
        return;
      }
      const remaining = 1 - progress;
      const carry = Math.max(-0.7, Math.min(0.7, travel));
      const nextLean = (fromLean + carry * progress * 3) * remaining ** 2;
      update(from + travel * (1 - remaining ** 3), nextLean);
      animation.current = requestAnimationFrame(step);
    };
    animation.current = requestAnimationFrame(step);
  }, [count, reducedMotion, stop, update]);

  const glide = useCallback((now) => {
    const motion = inertia.current;
    if (!motion) return;
    const elapsed = Math.max(0, Math.min((now - motion.time) / 1000, 0.05));
    motion.time = now;

    // Critical damping keeps the current velocity as the wheel target changes.
    const offset = positionRef.current - motion.destination;
    const momentum = (motion.velocity + glideDamping * offset) * elapsed;
    const decay = Math.exp(-glideDamping * elapsed);
    const remaining = (offset + momentum) * decay;
    motion.velocity = (motion.velocity - glideDamping * momentum) * decay;

    const still = Math.abs(remaining) < 0.002 && Math.abs(motion.velocity) < 0.025;
    if (motion.settling && (still || offset * remaining < 0)) {
      snap(motion.destination, true);
      return;
    }

    const tilt = clamp(motion.velocity / 5, 1);
    const lean = tilt + (leanRef.current - tilt) * Math.exp(-18 * elapsed);
    update(motion.destination + remaining, lean);
    animation.current = requestAnimationFrame(glide);
  }, [snap, update]);

  useEffect(() => {
    const stage = viewport.current;
    if (count < 2) return undefined;

    const onWheel = (event) => {
      if (event.ctrlKey || drag.current?.locked) return;
      const mode = event.deltaMode;
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const delta = horizontal ? event.deltaX : event.deltaY;
      if (!delta || !event.cancelable) return;
      event.preventDefault();
      clearTimeout(wheelEnd.current);

      const unit = mode === 1 ? 16 : mode === 2 ? stage.clientWidth : 1;
      const stepWidth = horizontal ? Math.max(180, stage.clientWidth * 0.35) : 240;
      const threshold = horizontal ? 0.12 : 0.06;
      const previous = inertia.current;
      if (!previous || previous.settling) {
        const origin = previous?.destination ?? positionRef.current;
        inertia.current = {
          origin,
          destination: origin,
          distance: 0,
          settling: false,
          velocity: previous?.velocity ?? 0,
          time: previous?.time ?? performance.now(),
        };
        if (!previous && !reducedMotion) {
          cancelAnimationFrame(animation.current);
          animation.current = requestAnimationFrame(glide);
        }
      }

      const motion = inertia.current;
      motion.distance += clamp(delta * unit / stepWidth, 0.65);
      const start = Math.round(motion.origin);
      const index = motion.origin + motion.distance;
      const nearest = Math.round(index);
      // Even one short notch can advance to the next project.
      const direction = Math.abs(motion.distance) > threshold ? Math.sign(motion.distance) : 0;
      const destination = nearest === start ? start + direction : nearest;
      const limit = motion.distance < 0 ? Math.max : Math.min;
      const step = limit(index, destination);
      motion.destination = step + (destination - step) * 0.55;
      target.current = destination;
      wheelEnd.current = setTimeout(() => {
        if (reducedMotion) {
          snap(destination, true);
          return;
        }
        motion.settling = true;
        motion.destination = destination;
      }, 95);
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [count, reducedMotion, snap, glide]);

  useEffect(() => stop, [stop]);

  useEffect(() => {
    if (reducedMotion) snap(target.current, true);
  }, [reducedMotion, snap]);

  function onPointerDown(event) {
    if (event.button !== 0 || drag.current || event.isPrimary === false) return;
    suppressClick.current = false;
    if (count < 2) return;
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      pointerType: event.pointerType,
      start: positionRef.current,
      distance: 0,
      velocity: 0,
      lastMove: performance.now(),
      locked: false,
    };
  }

  function onPointerMove(event) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (!gesture.locked) {
      if (Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) {
        drag.current = null;
        suppressClick.current = true;
        return;
      }
      if (Math.abs(dx) < 8) return;
      stop();
      gesture.start = positionRef.current;
      event.currentTarget.setPointerCapture?.(event.pointerId);
      gesture.locked = true;
      suppressClick.current = true;
      setDragging(true);
    }

    const stepWidth = Math.max(150, event.currentTarget.clientWidth * 0.48);
    const distance = -dx / stepWidth;
    const now = performance.now();
    const seconds = Math.max(0.008, (now - gesture.lastMove) / 1000);
    const velocity = (distance - gesture.distance) / seconds;
    gesture.velocity = seconds >= 0.09 ? velocity : gesture.velocity * 0.35 + velocity * 0.65;
    gesture.lastMove = now;
    gesture.distance = distance;
    if (!reducedMotion) followInput(gesture.start + gesture.distance);
  }

  function endDrag(event, cancelled = false) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    drag.current = null;
    if (!gesture.locked) return;

    setDragging(false);
    const touchGlide = gesture.pointerType === "touch" && !cancelled && !reducedMotion;
    const now = performance.now();
    const velocity = touchGlide && now - gesture.lastMove < 90 ? clamp(gesture.velocity, 7) : 0;
    const from = Math.round(gesture.start);
    // Use a short look-ahead so a flick travels farther than a slow swipe.
    const to = Math.round(gesture.start + gesture.distance + clamp(velocity * 0.1, 0.5));
    const direction = !cancelled && Math.abs(event.clientX - gesture.x) >= 24
      ? Math.sign(gesture.distance)
      : 0;
    const destination = to === from ? from + direction : to;
    if (!touchGlide) {
      snap(destination);
      return;
    }
    target.current = destination;
    const remaining = destination - positionRef.current;
    inertia.current = {
      destination,
      settling: true,
      time: now,
      velocity: velocity * remaining > 0 ? clamp(velocity, Math.abs(remaining) * glideDamping) : 0,
    };
    animation.current = requestAnimationFrame(glide);
  }

  function select(index, immediate = false) {
    const next = Math.round(positionRef.current + projectOffset(index, positionRef.current, count));
    if (next !== target.current || (immediate && positionRef.current !== next)) snap(next, immediate);
  }

  return {
    viewport,
    position,
    lean,
    settledIndex,
    activeIndex: wrap(Math.round(position), count),
    select,
    move: (direction) => snap(target.current + direction),
    viewportProps: {
      "data-dragging": dragging || undefined,
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: (event) => endDrag(event, true),
      onLostPointerCapture: (event) => endDrag(event, true),
      onPointerLeave: (event) => {
        if (!drag.current?.locked) endDrag(event, true);
      },
      onClickCapture: (event) => {
        if (suppressClick.current && event.detail > 0) {
          event.preventDefault();
          event.stopPropagation();
        }
      },
    },
  };
}
