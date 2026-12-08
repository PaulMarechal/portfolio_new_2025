import React, {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges } from "@react-three/drei/core/Edges";
import { Environment } from "@react-three/drei/core/Environment";
import { Image } from "@react-three/drei/core/Image";
import { Lightformer } from "@react-three/drei/core/Lightformer";
import { MeshReflectorMaterial } from "@react-three/drei/core/MeshReflectorMaterial";
import { MeshTransmissionMaterial } from "@react-three/drei/core/MeshTransmissionMaterial";
import { PerformanceMonitor } from "@react-three/drei/core/PerformanceMonitor";
import { useTexture } from "@react-three/drei/core/Texture";
import * as THREE from "three";
import HeroSculpture from "./OpticalHero";
import { galleryRadius, projectOffset } from "./galleryPosition";
import "./optical-scene.css";

// Only these local lights are used for reflections: the scene has no HDRI request.
function OpticalStudio({ mode }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2, 5, 5]} intensity={2} color="#f5f6ff" />
      <Environment resolution={mode === "hero" ? 256 : 128} frames={1}>
        {mode === "hero" && <color attach="background" args={["#787878"]} />}
        {mode === "hero" && (
          <>
            <Lightformer
              form="rect"
              intensity={9}
              position={[4.7, 4.2, 0.4]}
              scale={[0.9, 4, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={7}
              position={[-1.15, 5.8, 1.45]}
              scale={[5, 0.65, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={7}
              position={[-4.7, 4.2, 0.4]}
              scale={[0.75, 4, 1]}
              target={[0, 0, 0]}
            />
          </>
        )}
        {mode === "hero" && (
          <Lightformer
            form="rect"
            intensity={0.22}
            position={[-1, 0, -7]}
            scale={[7, 5, 1]}
            target={[0, 0, 0]}
          />
        )}
        {mode === "hero" && (
          <Lightformer
            form="rect"
            intensity={1.8}
            position={[1, -4, -3]}
            scale={[6, 0.9, 1]}
            target={[0, 0, 0]}
          />
        )}
        {mode === "hero" && (
          <Lightformer
            form="rect"
            intensity={4}
            position={[-1, 3, -4]}
            scale={[6, 0.7, 1]}
            target={[0, 0, 0]}
          />
        )}
        {mode === "hero" && (
          <Lightformer
            form="rect"
            intensity={3}
            position={[0, 4, 3]}
            scale={[6, 0.8, 1]}
            target={[0, 0, 0]}
          />
        )}
        <Lightformer
          form="rect"
          intensity={6}
          position={[-4, 3, 2]}
          scale={[1.1, 7, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={5}
          position={[4, 1, 3]}
          scale={[0.5, 6, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={3}
          position={[0, 5, -1]}
          scale={[6, 0.5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#91b7d1"
          position={[-3, -1, 0]}
          scale={[0.2, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#cbb7df"
          position={[3, 0, -2]}
          scale={[0.3, 5, 1]}
          target={[0, 0, 0]}
        />
      </Environment>
    </>
  );
}

class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    // The DOM image underneath remains available if a GPU or texture fails.
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function Ground({ mobile, y = -2.2, x = 0 }) {
  const fade = useMemo(() => {
    const size = 128;
    const data = new Uint8Array(size * size * 4);
    for (let row = 0; row < size; row++) {
      for (let column = 0; column < size; column++) {
        const radius = Math.hypot(
          (column / (size - 1) - 0.5) * 2,
          (row / (size - 1) - 0.5) * 2,
        );
        const intensity = Math.round(
          Math.pow(Math.max(0, 1 - radius), 2.2) * 255,
        );
        const index = (row * size + column) * 4;
        data[index] = data[index + 1] = data[index + 2] = intensity;
        data[index + 3] = 255;
      }
    }
    const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
    texture.magFilter = texture.minFilter = THREE.LinearFilter;
    texture.needsUpdate = true;
    return texture;
  }, []);
  useEffect(() => () => fade.dispose(), [fade]);

  return (
    <group position={[x, y, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[18, 14]} />
        {mobile ? (
          <meshStandardMaterial
            color="#080809"
            metalness={0.8}
            roughness={0.23}
            alphaMap={fade}
            transparent
            depthWrite={false}
          />
        ) : (
          <MeshReflectorMaterial
            color="#080809"
            metalness={0.7}
            roughness={0.23}
            resolution={256}
            blur={[80, 40]}
            mixBlur={0.9}
            mixStrength={1.25}
            mirror={0.52}
            depthScale={0.15}
            minDepthThreshold={0.5}
            maxDepthThreshold={1.5}
            alphaMap={fade}
            transparent
            depthWrite={false}
          />
        )}
      </mesh>
      <mesh position={[0, 0.006, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7, 3.8]} />
        <meshBasicMaterial
          color="#adbecd"
          alphaMap={fade}
          transparent
          opacity={0.13}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function GalleryRig({ motion, reducedMotion }) {
  const previous = useRef(motion.current.visualPosition);
  useEffect(() => {
    const data = motion.current;
    return () => data.titles?.style.removeProperty("--gallery-visual-position");
  }, [motion]);
  useFrame((state, delta) => {
    const data = motion.current;
    data.visualPosition = reducedMotion
      ? data.position
      : THREE.MathUtils.damp(
          data.visualPosition,
          data.position,
          data.dragging ? 20 : 8,
          delta,
        );
    const titleStyle = data.titles?.style;
    const position = data.visualPosition.toFixed(4);
    if (
      titleStyle &&
      titleStyle.getPropertyValue("--gallery-visual-position") !== position
    )
      titleStyle.setProperty("--gallery-visual-position", position);
    const velocity =
      (data.visualPosition - previous.current) / Math.max(0.008, delta);
    data.velocity = reducedMotion
      ? 0
      : THREE.MathUtils.damp(
          data.velocity,
          THREE.MathUtils.clamp(velocity, -5, 5),
          7,
          delta,
        );
    previous.current = data.visualPosition;
    const cursor = data.dragging
      ? "grabbing"
      : data.hovered !== null
        ? "pointer"
        : "grab";
    if (state.gl.domElement.style.cursor !== cursor)
      state.gl.domElement.style.cursor = cursor;
    if (Math.abs(data.velocity) > 0.08 && !data.dragging)
      state.events.update?.();
  });
  return null;
}

function GalleryScreen({ project, imageRef, maxWidth, maxHeight, mobile }) {
  const source = useTexture(
    mobile ? project.thumbnailSmall : project.thumbnail,
  );
  const maxAnisotropy = useThree((state) =>
    Math.min(8, state.gl.capabilities.getMaxAnisotropy()),
  );
  const texture = useMemo(() => {
    const copy = source.clone();
    copy.colorSpace = THREE.SRGBColorSpace;
    copy.anisotropy = maxAnisotropy;
    copy.needsUpdate = true;
    return copy;
  }, [source, maxAnisotropy]);
  useEffect(() => () => texture.dispose(), [texture]);
  const aspect = texture.image.width / texture.image.height;
  const width = Math.min(maxWidth, maxHeight * aspect);
  const height = width / aspect;
  return (
    <Image
      ref={imageRef}
      texture={texture}
      scale={[width, height]}
      transparent
      toneMapped={false}
    />
  );
}

function GalleryCard({
  project,
  index,
  motion,
  mobile,
  reducedMotion,
  onSelect,
  onOpen,
  scrollState,
}) {
  const group = useRef();
  const image = useRef();
  const size = useThree((state) => state.size);
  const maxWidth = Math.min(1050, size.width * (mobile ? 0.82 : 0.61));
  const maxHeight = size.height * 0.72;
  useFrame((_, delta) => {
    if (!group.current || !image.current) return;
    const data = motion.current;
    const distance = index - data.visualPosition;
    const center = Math.exp(-distance * distance * 1.35);
    const x = size.width * (distance * (mobile ? 0.79 : 0.55) - (mobile ? 0 : 0.08));
    const offset = Math.tanh(distance);
    const y = size.height * (0.05 + offset * (mobile ? 0.12 : 0.18));
    const movement = Math.min(1, Math.abs(data.velocity) / 4);
    const scale = (0.72 + center * 0.28) * (1 - movement * 0.05);
    group.current.position.set(x, y, -distance * distance);
    group.current.scale.set(scale, scale, 1);
    const material = image.current.material;
    const hover = data.hovered === index && !data.dragging;
    const grayscale = hover ? 0 : (1 - center) * 0.65;
    material.grayscale = reducedMotion
      ? grayscale
      : THREE.MathUtils.damp(material.grayscale, grayscale, 8, delta);
    const exit = reducedMotion ? 0 : (scrollState?.current?.galleryExit ?? 0);
    material.opacity = (0.76 + center * 0.24) * (1 - exit * 0.36);

    // The HTML poster uses the same bounds as the flat image for both shared transitions.
    const poster = data.poster;
    if (poster?.dataset.projectId === project.id) {
      const left = `${size.width / 2 + x}px`;
      const top = `${size.height / 2 - y}px`;
      const width = `${image.current.scale.x * group.current.scale.x}px`;
      if (poster.style.left !== left) poster.style.left = left;
      if (poster.style.top !== top) poster.style.top = top;
      if (poster.style.width !== width) poster.style.width = width;
    }
  });
  return (
    <group
      ref={group}
      onPointerOver={(event) => {
        event.stopPropagation();
        motion.current.hovered = index;
      }}
      onPointerOut={() => {
        if (motion.current.hovered === index) motion.current.hovered = null;
      }}
      onClick={(event) => {
        if (event.delta > 8 || motion.current.dragging) return;
        event.stopPropagation();
        if (Math.abs(index - motion.current.position) < 0.35)
          onOpen?.(project.id);
        else onSelect?.(index);
      }}
    >
      <SceneBoundary fallback={null}>
        <Suspense fallback={null}>
          <GalleryScreen
            project={project}
            imageRef={image}
            maxWidth={maxWidth}
            maxHeight={maxHeight}
            mobile={mobile}
          />
        </Suspense>
      </SceneBoundary>
    </group>
  );
}

function GalleryScene({
  projects,
  activeIndex,
  onSelect,
  onOpen,
  mobile,
  reducedMotion,
  galleryMotion,
  galleryWindowIndex,
  scrollState,
}) {
  const fallbackMotion = useRef({
    position: activeIndex,
    visualPosition: activeIndex,
    velocity: 0,
    hovered: null,
    dragging: false,
  });
  const motion = galleryMotion || fallbackMotion;
  const center = galleryWindowIndex ?? activeIndex;
  const visible = projects
    .map((project, index) => ({
      project,
      index: center + projectOffset(center, index, projects.length),
    }))
    .filter((item) => Math.abs(item.index - center) <= galleryRadius);
  return (
    <>
      <GalleryRig motion={motion} reducedMotion={reducedMotion} />
      {visible.map((item) => (
        <GalleryCard
          key={item.project.id}
          {...item}
          motion={motion}
          mobile={mobile}
          reducedMotion={reducedMotion}
          onSelect={onSelect}
          onOpen={onOpen}
          scrollState={scrollState}
        />
      ))}
    </>
  );
}

function ContactScene({ mobile, reducedMotion }) {
  const crystal = useRef();
  useFrame(({ clock }, delta) => {
    if (!crystal.current || reducedMotion) return;
    crystal.current.rotation.y += delta * 0.065;
    crystal.current.rotation.x =
      0.18 + Math.sin(clock.elapsedTime * 0.18) * 0.06;
  });
  return (
    <>
      <mesh ref={crystal} rotation={[0.18, 0.36, -0.1]} position={[0, 0.05, 0]}>
        <icosahedronGeometry args={[2.05, 0]} />
        <MeshTransmissionMaterial
          transmission={1}
          thickness={1.15}
          roughness={0.035}
          ior={1.4}
          chromaticAberration={0.045}
          samples={4}
          resolution={mobile ? 256 : 512}
          anisotropicBlur={0.02}
          distortion={0}
          temporalDistortion={0}
          envMapIntensity={1.7}
          color="#f4f7ff"
        />
        <Edges color="#c1d0e3" transparent opacity={0.46} lineWidth={0.6} />
      </mesh>
      <Ground mobile={mobile} y={-1.96} />
    </>
  );
}

function RendererLifecycle({ onFailure }) {
  const { gl, invalidate } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event) => {
      event.preventDefault();
      onFailure();
    };
    canvas.addEventListener("webglcontextlost", lost);
    invalidate();
    return () => canvas.removeEventListener("webglcontextlost", lost);
  }, [gl, invalidate, onFailure]);
  return null;
}

function Fallback({ project, mode }) {
  return (
    <div
      className={`optical-scene-fallback optical-scene-fallback--${mode}`}
      aria-hidden="true"
    >
      {mode === "contact" ? (
        <div className="optical-scene-fallback-crystal" />
      ) : (
        project?.image && (
          <img
            src={project.thumbnailSmall || project.image}
            alt=""
            loading="lazy"
            decoding="async"
          />
        )
      )}
    </div>
  );
}

/** Decorative canvas; accessible titles and gallery controls are provided in the DOM by its parent. */
export default function OpticalScene({
  mode = "hero",
  projects = [],
  activeIndex = 0,
  onSelect,
  onOpen,
  galleryMotion,
  galleryWindowIndex,
  scrollState,
  heroAction,
  reducedMotion = false,
  paused = false,
  className = "",
}) {
  const root = useRef();
  const [mobile, setMobile] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(
    () =>
      typeof document === "undefined" || document.visibilityState !== "hidden",
  );
  const [failed, setFailed] = useState(false);
  const [desktopDpr, setDesktopDpr] = useState(1.75);
  const onFailure = React.useCallback(() => setFailed(true), []);
  const lowerQuality = React.useCallback(() => setDesktopDpr(1.25), []);

  useEffect(() => {
    const element = root.current;
    const resize = () =>
      setMobile(
        element.clientWidth < 700 ||
          window.matchMedia("(max-width: 700px)").matches,
      );
    resize();
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    observer?.observe(element);
    window.addEventListener("resize", resize, { passive: true });
    const intersection =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { rootMargin: "100px" },
          )
        : null;
    intersection?.observe(element);
    const visibility = () =>
      setTabVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer?.disconnect();
      intersection?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  const fallback = (
    <Fallback project={projects[activeIndex] || projects[0]} mode={mode} />
  );
  const Scene =
    mode === "gallery"
      ? GalleryScene
      : mode === "contact"
        ? ContactScene
        : HeroSculpture;

  return (
    <div
      ref={root}
      className={`optical-scene optical-scene--${mode} ${className}`}
      aria-hidden="true"
    >
      {failed ? (
        fallback
      ) : (
        <SceneBoundary fallback={fallback}>
          <Canvas
            dpr={
              mobile
                ? Math.min(1.5, window.devicePixelRatio || 1)
                : [1.25, desktopDpr]
            }
            orthographic={mode === "gallery"}
            camera={{
              position: mode === "gallery" ? [0, 0, 10] : [0, 0.25, 8.8],
              fov: mobile ? 40 : 38,
              near: 0.1,
              far: 60,
            }}
            frameloop={
              inView && tabVisible && !reducedMotion && !paused ? "always" : "demand"
            }
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            fallback={fallback}
            onCreated={({ gl }) => {
              gl.setClearColor("#050608", 0);
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.05;
            }}
          >
            <RendererLifecycle onFailure={onFailure} />
            {!mobile &&
              !reducedMotion &&
              inView &&
              tabVisible &&
              desktopDpr > 1.25 && (
                <PerformanceMonitor
                  flipflops={2}
                  bounds={() => [42, Infinity]}
                  onDecline={lowerQuality}
                  onFallback={lowerQuality}
                />
              )}
            {mode !== "gallery" && <OpticalStudio mode={mode} />}
            <Scene
              projects={projects}
              activeIndex={activeIndex}
              onSelect={onSelect}
              onOpen={onOpen}
              galleryMotion={galleryMotion}
              galleryWindowIndex={galleryWindowIndex}
              scrollState={scrollState}
              heroAction={heroAction}
              mobile={mobile}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </SceneBoundary>
      )}
    </div>
  );
}
