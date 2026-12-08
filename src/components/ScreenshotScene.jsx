// Adapted from pmndrs/examples/infinite-scroll (MIT, see public/licenses/pmndrs-examples.txt).
import React, { Component, Suspense, useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Image } from "@react-three/drei/core/Image";
import { useTexture } from "@react-three/drei/core/Texture";
import { MathUtils } from "three";
import { layoutScreenshots, screenshotTrackPosition } from "./screenshotDimensions";

function Capture({ texture, item, layout, motion }) {
  const group = useRef();
  const { invalidate } = useThree();
  const plane = (item + 1) % 3 - 1;
  const scale = layout.sizes[item];

  useFrame((_, elapsed) => {
    const dt = Math.min(elapsed, 0.05);
    const { position, delta, reduced } = motion.current;
    const x = screenshotTrackPosition(position, item, layout);
    const advance = reduced ? 0 : Math.max(0, delta * 50);
    group.current.position.z = reduced ? 0 : MathUtils.damp(group.current.position.z, advance, 4, dt);
    group.current.position.x = x;
    if (Math.abs(group.current.position.z - advance) > 0.0001) invalidate();
  });

  return (
    <group ref={group}>
      <Image texture={texture} position={[0, 0, plane]}
        scale={scale} grayscale={0} />
    </group>
  );
}

function Captures({ shots, motion, redraw, onReady }) {
  const { viewport, invalidate } = useThree();
  const textures = useTexture(shots.map((shot) => shot.image));
  const layout = layoutScreenshots(textures.map((texture) => texture.image), viewport.width);
  useEffect(() => {
    redraw.current = invalidate;
    onReady(true);
    return () => { redraw.current = null; };
  }, [invalidate, onReady, redraw]);
  return shots.map((shot, item) => (
    <Capture key={`${shot.image}-${item}`} texture={textures[item]} item={item}
      layout={layout} motion={motion} />
  ));
}

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onReady(false); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function ScreenshotScene({ shots, motion, redraw, onReady }) {
  return (
    <SceneBoundary onReady={onReady}>
      <Canvas className="detail-loop-canvas" camera={{ position: [0, 0, 5], fov: 75 }}
        gl={{ antialias: false, alpha: true }} dpr={[1, 1.5]} frameloop="demand"
        fallback={null} onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", () => onReady(false), { once: true });
        }}>
        <Suspense fallback={null}>
          <Captures shots={shots} motion={motion} redraw={redraw} onReady={onReady} />
        </Suspense>
      </Canvas>
    </SceneBoundary>
  );
}
