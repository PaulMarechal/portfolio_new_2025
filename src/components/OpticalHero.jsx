import React, {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Edges } from "@react-three/drei/core/Edges";
import { MeshRefractionMaterial } from "@react-three/drei/core/MeshRefractionMaterial";
import useProjectReflectionEnvironment, {
  PROJECT_REFLECTION_COUNT,
} from "./useProjectReflectionEnvironment";
import * as THREE from "three";

// Large, planar cuts keep the gemstone's silhouette and the project reflections
// readable. One closed glass volume supplies refraction for the entire stone.
function createGemstone() {
  const ring = (radius, y) =>
    Array.from({ length: 8 }, (_, index) => {
      const angle = (index / 8) * Math.PI * 2 + Math.PI / 8;
      return new THREE.Vector3(
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * radius,
      );
    });
  const table = ring(0.88, 1.22);
  const crown = ring(1.83, 0.42);
  const girdle = ring(1.83, 0.27);
  const tip = new THREE.Vector3(0, -1.72, 0);
  const positions = [];
  const face = (points) => {
    const indices = points.length === 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3];
    for (const index of indices) positions.push(...points[index].toArray());
  };
  for (let index = 0; index < 8; index++) {
    const next = (index + 1) % 8;
    face([table[index], table[next], crown[next], crown[index]]);
    face([crown[index], crown[next], girdle[next], girdle[index]]);
    face([girdle[index], girdle[next], tip]);
    face([new THREE.Vector3(0, 1.22, 0), table[next], table[index]]);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );
  // Drei's refraction material converts its input to non-indexed triangles.
  // Keep a separate vertex per corner so indexing preserves the flat cuts.
  geometry.setIndex(Array.from({ length: positions.length / 3 }, (_, i) => i));
  geometry.computeVertexNormals();
  return geometry;
}

const EMPTY_PROJECTS = {
  texture: null,
  count: 0,
  positions: Array.from(
    { length: PROJECT_REFLECTION_COUNT },
    () => new THREE.Vector3(),
  ),
  rights: Array.from(
    { length: PROJECT_REFLECTION_COUNT },
    () => new THREE.Vector3(1, 0, 0),
  ),
  ups: Array.from(
    { length: PROJECT_REFLECTION_COUNT },
    () => new THREE.Vector3(0, 1, 0),
  ),
  halfSizes: Array.from(
    { length: PROJECT_REFLECTION_COUNT },
    () => new THREE.Vector2(1, 1),
  ),
  rects: Array.from(
    { length: PROJECT_REFLECTION_COUNT },
    () => new THREE.Vector4(),
  ),
};
const PROJECT_ORIGIN = new THREE.Vector3();

// Refraction alone paints the environment with alpha=1. Composite only the
// optical highlights, leaving the real page visible through the glass body.
function prepareTransparentCrystal(
  shader,
  projectEnvironment,
  projectStrength,
  projectOrigin,
) {
  const projects = projectEnvironment || EMPTY_PROJECTS;
  shader.uniforms.uProjectAtlas = { value: projects.texture };
  shader.uniforms.uProjectCount = { value: projects.count };
  shader.uniforms.uProjectPositions = { value: projects.positions };
  shader.uniforms.uProjectRights = { value: projects.rights };
  shader.uniforms.uProjectUps = { value: projects.ups };
  shader.uniforms.uProjectHalfSizes = { value: projects.halfSizes };
  shader.uniforms.uProjectRects = { value: projects.rects };
  shader.uniforms.uProjectOrigin = { value: projectOrigin || PROJECT_ORIGIN };
  shader.uniforms.uProjectStrength = projectStrength;
  shader.fragmentShader = shader.fragmentShader.replace(
    "uniform float opacity;",
    /* glsl */ `uniform float opacity;
      uniform sampler2D uProjectAtlas;
      uniform int uProjectCount;
      uniform vec3 uProjectPositions[${PROJECT_REFLECTION_COUNT}];
      uniform vec3 uProjectRights[${PROJECT_REFLECTION_COUNT}];
      uniform vec3 uProjectUps[${PROJECT_REFLECTION_COUNT}];
      uniform vec2 uProjectHalfSizes[${PROJECT_REFLECTION_COUNT}];
      uniform vec4 uProjectRects[${PROJECT_REFLECTION_COUNT}];
      uniform vec3 uProjectOrigin;
      uniform float uProjectStrength;

      vec3 panelTangent(vec3 shift, vec3 direction, vec3 normal, float incidence) {
        return shift - direction * (dot(shift, normal) / incidence);
      }

      vec4 projectReflection(vec3 origin, vec3 direction) {
        // Evaluate derivatives before the panel search branches at image edges.
        vec3 originDx = dFdx(origin);
        vec3 originDy = dFdy(origin);
        vec3 rayDx = dFdx(direction);
        vec3 rayDy = dFdy(direction);
        float closest = 10000.0;
        vec2 localUv = vec2(0.0);
        int hit = -1;
        for (int panel = 0; panel < ${PROJECT_REFLECTION_COUNT}; panel++) {
          if (panel >= uProjectCount) break;
          vec3 panelNormal = cross(uProjectRights[panel], uProjectUps[panel]);
          float denominator = dot(direction, panelNormal);
          if (denominator >= -0.0001) continue;
          float distance = dot(uProjectPositions[panel] - origin, panelNormal) / denominator;
          if (distance <= 0.001 || distance >= closest) continue;
          vec3 point = origin + direction * distance - uProjectPositions[panel];
          vec2 uv = vec2(dot(point, uProjectRights[panel]), dot(point, uProjectUps[panel]));
          uv = uv / (2.0 * uProjectHalfSizes[panel]) + 0.5;
          if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) continue;
          closest = distance;
          localUv = uv;
          hit = panel;
        }
        if (hit < 0) return vec4(0.0);

        // Orient each reflected capture from the viewer's side of the facet.
        vec3 right = uProjectRights[hit];
        vec3 up = uProjectUps[hit];
        vec3 normal = cross(right, up);
        float incidence = dot(direction, normal);
        vec3 panelDx = panelTangent(originDx + closest * rayDx, direction, normal, incidence);
        vec3 panelDy = panelTangent(originDy + closest * rayDy, direction, normal, incidence);
        vec2 uvDx = vec2(dot(panelDx, right), dot(panelDx, up));
        vec2 uvDy = vec2(dot(panelDy, right), dot(panelDy, up));
        float handedness = uvDx.x * uvDy.y - uvDx.y * uvDy.x;
        // The inverse projection's first column gives the screen direction of a text line.
        bool mirrored = handedness < 0.0;
        bool pointsLeft = (uvDy.y < 0.0) != mirrored;
        if (pointsLeft) localUv.x = 1.0 - localUv.x;
        if (pointsLeft != mirrored) localUv.y = 1.0 - localUv.y;

        float edge = min(min(localUv.x, 1.0 - localUv.x), min(localUv.y, 1.0 - localUv.y));
        float alpha = smoothstep(0.0, 0.08, edge);
        vec4 atlasRect = uProjectRects[hit];
        vec4 picture = texture2D(uProjectAtlas, atlasRect.xy + localUv * atlasRect.zw);
        alpha *= picture.a;
        return vec4(picture.rgb * alpha, alpha);
      }
    `,
  );
  shader.fragmentShader = shader.fragmentShader.replace(
    "gl_FragColor = vec4(mix(diffuseColor.rgb, vec3(1.0), nFresnel), diffuseColor.a);",
    /* glsl */ `
      vec3 worldNormal = normalize(normal);
      float facing = abs(dot(viewDirection, worldNormal));
      float grazing = pow(1.0 - facing, 6.0);
      float f0 = pow((ior - 1.0) / (ior + 1.0), 2.0);
      float reflectance = f0 + (1.0 - f0) * pow(1.0 - facing, 5.0);

      // The surface mirrors the actual studio strips. Internal refraction
      // supplies the volume; it no longer supplies a uniform grey sheen.
      vec3 reflectedDirection = reflect(viewDirection, worldNormal);
      vec3 reflectedStudio = textureGradient(envMap, reflectedDirection, directionCamPerfect).rgb;
      vec3 specularLight = reflectedStudio * reflectance * 3.0;
      vec3 transmittedLight = diffuseColor.rgb * 0.78 * (1.0 - reflectance);

      // Projects live outside the stone in a separate environment. Reflection
      // and internal exit rays select them; no facet has image UVs or a decal.
      vec3 projectRayOrigin = vWorldPosition - uProjectOrigin;
      vec4 projectMirror = projectReflection(projectRayOrigin, reflectedDirection);
      #ifdef CHROMATIC_ABERRATIONS
        vec3 projectExitDirection = rayDirectionG;
      #else
        vec3 projectExitDirection = rayDirection;
      #endif
      vec4 projectInside = projectReflection(projectRayOrigin, projectExitDirection);
      // Keep the image legible on the broad cuts as well as grazing facets.
      // Fresnel still varies its intensity as the stone turns.
      float projectFresnel = 0.40 + 0.60 * sqrt(reflectance);
      // The ray-plane sampler returns light weighted by a soft window edge.
      vec3 projectLight = (projectMirror.rgb * projectFresnel
        + projectInside.rgb * 0.035) * uProjectStrength;
      // A reflected screen occludes studio sources behind it. Keep a small
      // surface glint, without washing its image out with a second light field.
      specularLight *= 1.0 - projectMirror.a * 0.82;
      // Clear the diffuse veil only where a screen is actually reflected.
      // The rest of the glass keeps the same transparency and illumination.
      transmittedLight *= 1.0 - projectMirror.a * 0.48;
      vec3 glassLight = transmittedLight + specularLight + projectLight;
      float transmittedRadiance = max(transmittedLight.r, max(transmittedLight.g, transmittedLight.b));
      float specularRadiance = max(specularLight.r, max(specularLight.g, specularLight.b));
      float broadReflection = smoothstep(0.025, 0.22, transmittedRadiance);
      float highlight = smoothstep(0.08, 0.5, specularRadiance);
      float internalHighlight = smoothstep(0.75, 2.2, transmittedRadiance);
      float projectRadiance = max(projectLight.r, max(projectLight.g, projectLight.b));
      float projectPresence = smoothstep(0.025, 0.4, projectRadiance);
      float surfaceAlpha = opacity + grazing * 0.14 + broadReflection * 0.25
        + max(highlight, internalHighlight) * 0.42 + projectPresence * 0.30;
      gl_FragColor = vec4(glassLight, min(surfaceAlpha, 0.72));
    `,
  );
}
const clearCrystalProgramKey = () => "finite-project-reflections-v11";

class CaptureBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {}
  render() {
    return this.state.failed
      ? this.props.fallback || null
      : this.props.children;
  }
}

function ProjectOptics({
  projects,
  mobile,
  reducedMotion,
  interaction,
  projectOrigin,
}) {
  const projectEnvironment = useProjectReflectionEnvironment(projects, mobile);
  return (
    <CrystalGlass
      key={projectEnvironment.texture.uuid}
      mobile={mobile}
      projectEnvironment={projectEnvironment}
      projectOrigin={projectOrigin}
      reducedMotion={reducedMotion}
      interaction={interaction}
    />
  );
}

function CrystalGlass({
  mobile,
  projectEnvironment = null,
  projectOrigin,
  reducedMotion = false,
  interaction,
}) {
  const scene = useThree((state) => state.scene);
  const size = useThree((state) => state.size);
  const dpr = useThree((state) => state.viewport.dpr);
  const [environment, setEnvironment] = useState(() => scene.environment);
  const materials = useRef(new Set());
  const projectStrength = useMemo(() => ({ value: 1.4 }), []);
  const prepareMaterial = useCallback(
    (shader) => {
      prepareTransparentCrystal(
        shader,
        projectEnvironment,
        projectStrength,
        projectOrigin,
      );
    },
    [projectEnvironment, projectStrength, projectOrigin],
  );
  useFrame((_, delta) => {
    if (!interaction || reducedMotion) return;
    projectStrength.value = THREE.MathUtils.damp(
      projectStrength.value,
      interaction.current.hovered ? 1.6 : 1.4,
      5,
      Math.min(delta, 0.05),
    );
  });
  useEffect(() => {
    // The sibling studio installs its cube texture in a layout effect.
    setEnvironment(scene.environment);
  }, [scene]);
  useEffect(() => {
    const instances = materials.current;
    return () => instances.forEach((material) => material.bvh?.dispose());
  }, []);
  if (!environment)
    return (
      <meshPhysicalMaterial
        color="white"
        transparent
        opacity={0.06}
        depthWrite={false}
        roughness={0}
        ior={1.5}
      />
    );
  return (
    <MeshRefractionMaterial
      envMap={environment}
      resolution={[size.width * dpr, size.height * dpr]}
      bounces={mobile ? 2 : 3}
      ior={1.5}
      fresnel={0.45}
      aberrationStrength={0.002}
      fastChroma
      color="white"
      transparent
      opacity={0.09}
      depthWrite={false}
      onBeforeCompile={prepareMaterial}
      customProgramCacheKey={clearCrystalProgramKey}
      onUpdate={(material) => materials.current.add(material)}
    />
  );
}

export default function HeroSculpture({
  mobile = false,
  reducedMotion = false,
  scrollState,
  projects = [],
  heroAction,
}) {
  const sculpture = useRef();
  const spinner = useRef();
  const gesture = useRef(null);
  const suppressClick = useRef(false);
  const interaction = useRef({
    hovered: false,
    dragging: false,
    speed: 0,
    boost: 0,
    angle: 0,
    tilt: 0,
    inertiaY: 0,
    inertiaX: 0,
  });
  const { gl, invalidate } = useThree();
  const gemstone = useMemo(createGemstone, []);
  const baseX = mobile ? 0 : 1.95;
  const baseScale = mobile ? 1.09 : 1.05;
  const projectOrigin = useMemo(
    () => new THREE.Vector3(baseX, 0.08, 0),
    [baseX],
  );
  const applyOrientation = useCallback(() => {
    if (spinner.current)
      spinner.current.rotation.set(
        interaction.current.tilt,
        interaction.current.angle,
        0,
      );
    invalidate();
  }, [invalidate]);
  const releaseCapture = useCallback((drag) => {
    try {
      if (drag.target.hasPointerCapture?.(drag.id))
        drag.target.releasePointerCapture(drag.id);
    } catch {
      // A cancelled native gesture may already have released its pointer.
    }
  }, []);
  const cancelGesture = useCallback(
    (event) => {
      const drag = gesture.current;
      if (!drag) return;
      if (event?.pointerId != null && event.pointerId !== drag.id) return;
      gesture.current = null;
      suppressClick.current = true;
      const state = interaction.current;
      state.dragging = false;
      state.hovered = false;
      state.inertiaY = state.inertiaX = 0;
      releaseCapture(drag);
      gl.domElement.style.cursor = "";
      invalidate();
    },
    [gl, invalidate, releaseCapture],
  );
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("pointercancel", cancelGesture);
    canvas.addEventListener("lostpointercapture", cancelGesture);
    window.addEventListener("blur", cancelGesture);
    return () => {
      canvas.removeEventListener("pointercancel", cancelGesture);
      canvas.removeEventListener("lostpointercapture", cancelGesture);
      window.removeEventListener("blur", cancelGesture);
      cancelGesture();
    };
  }, [gl, cancelGesture]);
  const accelerate = useCallback(() => {
    const state = interaction.current;
    if (reducedMotion) {
      // Keep the chosen facet still when the visitor requests reduced motion.
      state.angle = (state.angle + Math.PI / 4) % (Math.PI * 2);
      applyOrientation();
      return;
    }
    state.boost = Math.min(16, state.boost + 3.2);
    // Apply the impulse on this click, before the next animation frame. Keep
    // the existing boost so repeated clicks add speed instead of restarting it.
    state.speed = (state.hovered ? 0.24 : 0) + state.boost;
    invalidate();
  }, [reducedMotion, invalidate, applyOrientation]);
  useEffect(() => {
    if (heroAction) heroAction.current = accelerate;
    return () => {
      if (heroAction?.current === accelerate) heroAction.current = null;
    };
  }, [heroAction, accelerate]);
  useEffect(
    () => () => {
      gl.domElement.style.cursor = "";
    },
    [gl],
  );
  useEffect(() => {
    // Do not resume an old impulse after toggling the motion preference.
    interaction.current.speed = 0;
    interaction.current.boost = 0;
    interaction.current.inertiaY = interaction.current.inertiaX = 0;
    cancelGesture();
  }, [reducedMotion, cancelGesture]);
  useEffect(
    () => () => {
      gemstone.dispose();
    },
    [gemstone],
  );
  useFrame(({ pointer, clock, events }, delta) => {
    if (!sculpture.current || reducedMotion) return;
    // A tab returning from the background must not skip through a full turn.
    delta = Math.min(delta, 0.05);
    const state = interaction.current;
    if (!gesture.current) {
      state.speed = THREE.MathUtils.damp(
        state.speed,
        (state.hovered ? 0.24 : 0) + state.boost,
        4.5,
        delta,
      );
      state.boost = THREE.MathUtils.damp(state.boost, 0, 1.05, delta);
      if (state.boost < 0.001) state.boost = 0;
      if (state.speed < 0.001 && !state.hovered && !state.boost)
        state.speed = 0;
      state.angle =
        (state.angle + (state.speed + state.inertiaY) * delta) % (Math.PI * 2);
      state.tilt = THREE.MathUtils.clamp(
        state.tilt + state.inertiaX * delta,
        -1.0,
        1.0,
      );
      state.inertiaY = THREE.MathUtils.damp(state.inertiaY, 0, 4, delta);
      state.inertiaX = THREE.MathUtils.damp(state.inertiaX, 0, 4, delta);
      if (Math.abs(state.inertiaY) < 0.001) state.inertiaY = 0;
      if (Math.abs(state.inertiaX) < 0.001) state.inertiaX = 0;
    }
    if (spinner.current)
      spinner.current.rotation.set(state.tilt, state.angle, 0);
    if (
      !gesture.current &&
      state.hovered &&
      (state.speed > 0.01 || Math.abs(state.inertiaY) > 0.01)
    )
      events.update?.();
    const progress = THREE.MathUtils.clamp(
      scrollState?.current?.heroProgress || 0,
      0,
      1,
    );
    sculpture.current.position.x = THREE.MathUtils.damp(
      sculpture.current.position.x,
      baseX + progress * 0.35,
      4,
      delta,
    );
    sculpture.current.position.y = THREE.MathUtils.damp(
      sculpture.current.position.y,
      0.08 + Math.sin(clock.elapsedTime * 0.45) * 0.035 + progress * 0.4,
      4,
      delta,
    );
    sculpture.current.position.z = THREE.MathUtils.damp(
      sculpture.current.position.z,
      -progress * 0.6,
      4,
      delta,
    );
    sculpture.current.rotation.x = THREE.MathUtils.damp(
      sculpture.current.rotation.x,
      0.28 + (mobile ? 0 : pointer.y * 0.1),
      4,
      delta,
    );
    sculpture.current.rotation.y = THREE.MathUtils.damp(
      sculpture.current.rotation.y,
      0.3 +
        Math.sin(clock.elapsedTime * 0.16) * 0.12 +
        progress * 0.65 +
        (mobile ? 0 : pointer.x * 0.18),
      4,
      delta,
    );
    sculpture.current.rotation.z = THREE.MathUtils.damp(
      sculpture.current.rotation.z,
      -0.13 + progress * 0.12,
      4,
      delta,
    );
    sculpture.current.scale.setScalar(
      THREE.MathUtils.damp(
        sculpture.current.scale.x,
        baseScale * (1 - progress * 0.12),
        4,
        delta,
      ),
    );
  });
  return (
    <group
      ref={sculpture}
      position={[baseX, 0.08, 0]}
      rotation={[0.28, 0.3, -0.13]}
      scale={baseScale}
      onPointerOver={(event) => {
        event.stopPropagation();
        interaction.current.hovered = event.pointerType !== "touch";
        gl.domElement.style.cursor = gesture.current ? "grabbing" : "grab";
      }}
      onPointerDown={(event) => {
        if (gesture.current || event.button !== 0 || event.isPrimary === false)
          return;
        event.stopPropagation();
        suppressClick.current = false;
        gesture.current = {
          id: event.pointerId,
          target: event.target,
          touch: event.pointerType === "touch",
          startX: event.clientX,
          startY: event.clientY,
          x: event.clientX,
          y: event.clientY,
          time: performance.now(),
          moved: false,
          velocityY: 0,
          velocityX: 0,
        };
        event.target.setPointerCapture(event.pointerId);
        gl.domElement.style.cursor = "grabbing";
      }}
      onPointerMove={(event) => {
        event.stopPropagation();
        const drag = gesture.current;
        if (drag && event.pointerId === drag.id) {
          const totalX = event.clientX - drag.startX;
          const totalY = event.clientY - drag.startY;
          if (!drag.moved) {
            if (Math.hypot(totalX, totalY) < 6) return;
            // Keep a vertical touch gesture available for normal page scrolling.
            if (drag.touch && Math.abs(totalY) > Math.abs(totalX)) {
              cancelGesture();
              return;
            }
            drag.moved = true;
            suppressClick.current = true;
            // A real orbit gesture takes control of the stone. A simple press
            // must preserve the accumulated click speed until its release.
            const state = interaction.current;
            state.speed = state.boost = state.inertiaY = state.inertiaX = 0;
          }
          const now = performance.now();
          const dt = Math.max(8, now - drag.time) / 1000;
          const dx = (event.clientX - drag.x) * 0.009;
          const dy = drag.touch ? 0 : (event.clientY - drag.y) * 0.007;
          const state = interaction.current;
          state.dragging = true;
          state.angle += dx;
          state.tilt = THREE.MathUtils.clamp(state.tilt + dy, -1.0, 1.0);
          drag.velocityY = THREE.MathUtils.clamp(dx / dt, -3.2, 3.2);
          drag.velocityX = THREE.MathUtils.clamp(dy / dt, -1.5, 1.5);
          drag.x = event.clientX;
          drag.y = event.clientY;
          drag.time = now;
          gl.domElement.style.cursor = "grabbing";
          applyOrientation();
          return;
        }
        interaction.current.hovered = event.pointerType !== "touch";
        gl.domElement.style.cursor = "grab";
      }}
      onPointerUp={(event) => {
        const drag = gesture.current;
        if (!drag || event.pointerId !== drag.id) return;
        event.stopPropagation();
        gesture.current = null;
        const state = interaction.current;
        state.dragging = false;
        if (
          drag.moved &&
          !reducedMotion &&
          performance.now() - drag.time < 90
        ) {
          state.inertiaY = drag.velocityY;
          state.inertiaX = drag.velocityX;
        }
        releaseCapture(drag);
        gl.domElement.style.cursor = state.hovered ? "grab" : "";
        invalidate();
      }}
      onPointerOut={(event) => {
        if (gesture.current) return;
        // Crossing a cut changes the hit mesh, not the hover of the whole stone.
        const stillOnStone = event.intersections.some(({ object }) => {
          for (let parent = object; parent; parent = parent.parent)
            if (parent === sculpture.current) return true;
          return false;
        });
        if (stillOnStone) return;
        interaction.current.hovered = false;
        gl.domElement.style.cursor = "";
      }}
      onClick={(event) => {
        event.stopPropagation();
        if (suppressClick.current || event.delta > 7) {
          suppressClick.current = false;
          return;
        }
        accelerate();
      }}
    >
      <group ref={spinner}>
        <mesh geometry={gemstone} renderOrder={1}>
          <CaptureBoundary fallback={<CrystalGlass mobile={mobile} />}>
            <Suspense fallback={<CrystalGlass mobile={mobile} />}>
              {projects.length ? (
                <ProjectOptics
                  projects={projects}
                  mobile={mobile}
                  reducedMotion={reducedMotion}
                  interaction={interaction}
                  projectOrigin={projectOrigin}
                />
              ) : (
                <CrystalGlass mobile={mobile} />
              )}
            </Suspense>
          </CaptureBoundary>
          <Edges
            threshold={15}
            color="#d4e2ef"
            transparent
            opacity={0.16}
            renderOrder={3}
          />
        </mesh>
      </group>
    </group>
  );
}
