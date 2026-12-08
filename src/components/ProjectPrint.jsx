import React, { memo } from "react";

const orbitRadius = 0.86;
const printRadius = 2.05; // Radii are measured in card heights.
const orbitPhase = -0.06;
const bandCount = 20;

// Consecutive cards advance along X and around the same circular section in Y/Z.
export function projectPrintPose(offset, lean) {
  const turn = offset * 1.53;
  const angle = orbitPhase - turn;
  const distance = Math.abs(offset);
  const approach = Math.min(1, distance / 0.55);
  const bend = approach * approach * (3 - 2 * approach);
  const side = Math.min(1, distance);
  return {
    "--orbit-lane": Math.sin(Math.max(-1.5, Math.min(1.5, offset)) * Math.PI / 3) / Math.sin(Math.PI / 3),
    "--orbit-side": side * side * (3 - 2 * side),
    "--orbit-y": orbitRadius * (Math.sin(angle) - Math.sin(orbitPhase)),
    "--orbit-z": orbitRadius * (Math.cos(angle) - Math.cos(orbitPhase)),
    "--orbit-angle": `${turn + bend * 0.33}rad`,
    "--orbit-bend": bend,
    "--orbit-lean": `${lean * (3.5 - bend)}deg`,
    "--orbit-opacity": Math.max(0, Math.min(1, (1.49 - distance) / 0.22)),
    "--orbit-shade": Math.min(0.16, distance * 0.11),
  };
}

const bands = Array.from({ length: bandCount }, (_, index) => {
  const row = (index + 0.5) / bandCount - 0.5;
  const angle = row / printRadius;
  return {
    "--band-base": `${row * 100}%`,
    "--band-y": `${(printRadius * Math.sin(angle) - row) * 100}%`,
    "--band-z": printRadius * (Math.cos(angle) - 1),
    "--band-angle": `${-angle}rad`,
    "--band-height": `${2 * printRadius * Math.sin(0.5 / (bandCount * printRadius)) * 100}%`,
    "--band-image-offset": -row,
  };
});

const ProjectPrint = memo(function ProjectPrint({ src, small }) {
  const artwork = small
    ? `image-set(url("${small}") 1x, url("${src}") 2x)`
    : `url("${src}")`;
  return (
    <span className="cylinder-print" aria-hidden="true" style={{ "--orbit-image": artwork }}>
      {bands.map((style, index) => (
        <span className="cylinder-band" key={index} style={style}>
          <span className="cylinder-front" />
        </span>
      ))}
      <span className="cylinder-back">
        <span className="cylinder-monogram">PM<span>.</span></span>
      </span>
    </span>
  );
});

export default ProjectPrint;
