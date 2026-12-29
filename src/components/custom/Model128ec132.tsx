/* eslint-disable */
import { useMemo } from 'react';
import * as THREE from 'three';

type ExtrudeSpec = {
  depth: number;
  bevelThickness?: number;
  bevelSize?: number;
  bevelSegments?: number;
  curveSegments?: number;
};

function makeExtrude(
  shapes: THREE.Shape | THREE.Shape[],
  spec: ExtrudeSpec
): THREE.ExtrudeGeometry {
  const {
    depth,
    bevelThickness = 0.04,
    bevelSize = 0.032,
    bevelSegments = 4,
    curveSegments = 28,
  } = spec;
  const geom = new THREE.ExtrudeGeometry(shapes, {
    depth,
    bevelEnabled: bevelThickness > 0 && bevelSize > 0,
    bevelThickness,
    bevelSize,
    bevelSegments,
    curveSegments,
  });
  geom.translate(0, 0, -depth / 2);
  geom.computeVertexNormals();
  return geom;
}

/* ===========================
   SERIF LETTER SHAPE BUILDERS
   =========================== */

function shapeS(): THREE.Shape {
  const s = new THREE.Shape();
  // Capital S with graceful top hook and bottom curl serif, height ~1.72, width ~1.22
  s.moveTo(0.46, 0.42);
  s.bezierCurveTo(0.44, 0.62, 0.24, 0.74, -0.02, 0.74);
  s.bezierCurveTo(-0.26, 0.74, -0.4, 0.62, -0.4, 0.47);
  s.bezierCurveTo(-0.4, 0.31, -0.24, 0.22, 0.08, 0.09);
  s.bezierCurveTo(0.47, -0.06, 0.64, -0.22, 0.64, -0.48);
  s.bezierCurveTo(0.64, -0.77, 0.37, -0.96, -0.03, -0.96);
  s.bezierCurveTo(-0.37, -0.96, -0.63, -0.82, -0.65, -0.56);
  s.bezierCurveTo(-0.66, -0.41, -0.54, -0.29, -0.37, -0.24);
  s.lineTo(-0.34, -0.33);
  s.bezierCurveTo(-0.43, -0.38, -0.46, -0.47, -0.45, -0.57);
  s.bezierCurveTo(-0.42, -0.73, -0.24, -0.83, -0.01, -0.83);
  s.bezierCurveTo(0.24, -0.83, 0.4, -0.7, 0.4, -0.52);
  s.bezierCurveTo(0.4, -0.34, 0.24, -0.24, -0.09, -0.1);
  s.bezierCurveTo(-0.46, 0.05, -0.63, 0.22, -0.63, 0.48);
  s.bezierCurveTo(-0.63, 0.74, -0.38, 0.89, -0.01, 0.89);
  s.bezierCurveTo(0.22, 0.89, 0.38, 0.83, 0.47, 0.83);
  s.bezierCurveTo(0.51, 0.83, 0.54, 0.85, 0.56, 0.88);
  s.lineTo(0.62, 0.88);
  s.lineTo(0.59, 0.42);
  s.closePath();
  return s;
}

function shapeH(): THREE.Shape {
  // Bold Trajan/Times serif H, height 1.32 (-0.66..0.66), width ~1.22
  const s = new THREE.Shape();
  s.moveTo(-0.63, 0.66);
  s.lineTo(-0.14, 0.66);
  s.lineTo(-0.14, 0.58);
  s.bezierCurveTo(-0.23, 0.58, -0.26, 0.54, -0.26, 0.45);
  s.lineTo(-0.26, 0.08);
  s.lineTo(0.26, 0.08);
  s.lineTo(0.26, 0.45);
  s.bezierCurveTo(0.26, 0.54, 0.23, 0.58, 0.14, 0.58);
  s.lineTo(0.14, 0.66);
  s.lineTo(0.63, 0.66);
  s.lineTo(0.63, 0.58);
  s.bezierCurveTo(0.54, 0.58, 0.51, 0.54, 0.51, 0.45);
  s.lineTo(0.51, -0.45);
  s.bezierCurveTo(0.51, -0.54, 0.54, -0.58, 0.63, -0.58);
  s.lineTo(0.63, -0.66);
  s.lineTo(0.14, -0.66);
  s.lineTo(0.14, -0.58);
  s.bezierCurveTo(0.23, -0.58, 0.26, -0.54, 0.26, -0.45);
  s.lineTo(0.26, -0.05);
  s.lineTo(-0.26, -0.05);
  s.lineTo(-0.26, -0.45);
  s.bezierCurveTo(-0.26, -0.54, -0.23, -0.58, -0.14, -0.58);
  s.lineTo(-0.14, -0.66);
  s.lineTo(-0.63, -0.66);
  s.lineTo(-0.63, -0.58);
  s.bezierCurveTo(-0.54, -0.58, -0.51, -0.54, -0.51, -0.45);
  s.lineTo(-0.51, 0.45);
  s.bezierCurveTo(-0.51, 0.54, -0.54, 0.58, -0.63, 0.58);
  s.closePath();
  return s;
}

function shapeA(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.04, 0.68);
  s.lineTo(0.06, 0.68);
  s.lineTo(0.49, -0.46);
  s.bezierCurveTo(0.53, -0.55, 0.57, -0.58, 0.65, -0.58);
  s.lineTo(0.65, -0.66);
  s.lineTo(0.16, -0.66);
  s.lineTo(0.16, -0.58);
  s.bezierCurveTo(0.25, -0.58, 0.27, -0.54, 0.24, -0.45);
  s.lineTo(0.16, -0.22);
  s.lineTo(-0.24, -0.22);
  s.lineTo(-0.32, -0.44);
  s.bezierCurveTo(-0.36, -0.54, -0.33, -0.58, -0.22, -0.58);
  s.lineTo(-0.22, -0.66);
  s.lineTo(-0.64, -0.66);
  s.lineTo(-0.64, -0.58);
  s.bezierCurveTo(-0.56, -0.58, -0.51, -0.53, -0.46, -0.42);
  s.closePath();

  const hole = new THREE.Path();
  hole.moveTo(-0.04, 0.29);
  hole.lineTo(-0.19, -0.1);
  hole.lineTo(0.11, -0.1);
  hole.closePath();
  s.holes.push(hole);
  return s;
}

function shapeM(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.76, 0.66);
  s.lineTo(-0.36, 0.66);
  s.lineTo(-0.01, -0.22);
  s.lineTo(0.35, 0.66);
  s.lineTo(0.76, 0.66);
  s.lineTo(0.76, 0.58);
  s.bezierCurveTo(0.66, 0.58, 0.63, 0.54, 0.63, 0.44);
  s.lineTo(0.63, -0.45);
  s.bezierCurveTo(0.63, -0.54, 0.66, -0.58, 0.76, -0.58);
  s.lineTo(0.76, -0.66);
  s.lineTo(0.25, -0.66);
  s.lineTo(0.25, -0.58);
  s.bezierCurveTo(0.35, -0.58, 0.38, -0.54, 0.38, -0.44);
  s.lineTo(0.38, 0.3);
  s.lineTo(-0.03, -0.66);
  s.lineTo(-0.09, -0.66);
  s.lineTo(-0.47, 0.28);
  s.lineTo(-0.47, -0.44);
  s.bezierCurveTo(-0.47, -0.54, -0.43, -0.58, -0.32, -0.58);
  s.lineTo(-0.32, -0.66);
  s.lineTo(-0.76, -0.66);
  s.lineTo(-0.76, -0.58);
  s.bezierCurveTo(-0.66, -0.58, -0.62, -0.54, -0.62, -0.44);
  s.lineTo(-0.62, 0.44);
  s.bezierCurveTo(-0.62, 0.54, -0.66, 0.58, -0.76, 0.58);
  s.closePath();
  return s;
}

function shapeI(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.27, 0.66);
  s.lineTo(0.27, 0.66);
  s.lineTo(0.27, 0.58);
  s.bezierCurveTo(0.16, 0.58, 0.13, 0.54, 0.13, 0.44);
  s.lineTo(0.13, -0.44);
  s.bezierCurveTo(0.13, -0.54, 0.16, -0.58, 0.27, -0.58);
  s.lineTo(0.27, -0.66);
  s.lineTo(-0.27, -0.66);
  s.lineTo(-0.27, -0.58);
  s.bezierCurveTo(-0.16, -0.58, -0.13, -0.54, -0.13, -0.44);
  s.lineTo(-0.13, 0.44);
  s.bezierCurveTo(-0.13, 0.54, -0.16, 0.58, -0.27, 0.58);
  s.closePath();
  return s;
}

function shapeP(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.5, 0.66);
  s.lineTo(0.08, 0.66);
  s.bezierCurveTo(0.39, 0.66, 0.56, 0.51, 0.56, 0.28);
  s.bezierCurveTo(0.56, 0.04, 0.38, -0.11, 0.07, -0.11);
  s.lineTo(-0.12, -0.11);
  s.lineTo(-0.12, -0.44);
  s.bezierCurveTo(-0.12, -0.54, -0.08, -0.58, 0.04, -0.58);
  s.lineTo(0.04, -0.66);
  s.lineTo(-0.5, -0.66);
  s.lineTo(-0.5, -0.58);
  s.bezierCurveTo(-0.4, -0.58, -0.37, -0.54, -0.37, -0.44);
  s.lineTo(-0.37, 0.44);
  s.bezierCurveTo(-0.37, 0.54, -0.4, 0.58, -0.5, 0.58);
  s.closePath();

  const hole = new THREE.Path();
  hole.moveTo(-0.12, 0.53);
  hole.lineTo(-0.12, 0.02);
  hole.lineTo(0.04, 0.02);
  hole.bezierCurveTo(0.22, 0.02, 0.31, 0.11, 0.31, 0.28);
  hole.bezierCurveTo(0.31, 0.45, 0.21, 0.53, 0.03, 0.53);
  hole.closePath();
  s.holes.push(hole);
  return s;
}

function shapeL(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.54, 0.66);
  s.lineTo(-0.02, 0.66);
  s.lineTo(-0.02, 0.58);
  s.bezierCurveTo(-0.12, 0.58, -0.16, 0.54, -0.16, 0.44);
  s.lineTo(-0.16, -0.52);
  s.lineTo(0.22, -0.52);
  s.bezierCurveTo(0.37, -0.52, 0.45, -0.46, 0.52, -0.28);
  s.lineTo(0.59, -0.28);
  s.lineTo(0.53, -0.66);
  s.lineTo(-0.54, -0.66);
  s.lineTo(-0.54, -0.58);
  s.bezierCurveTo(-0.44, -0.58, -0.41, -0.54, -0.41, -0.44);
  s.lineTo(-0.41, 0.44);
  s.bezierCurveTo(-0.41, 0.54, -0.44, 0.58, -0.54, 0.58);
  s.closePath();
  return s;
}

function shapeC(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0.55, 0.26);
  s.lineTo(0.48, 0.26);
  s.bezierCurveTo(0.41, 0.47, 0.26, 0.56, 0.06, 0.56);
  s.bezierCurveTo(-0.21, 0.56, -0.35, 0.35, -0.35, 0.0);
  s.bezierCurveTo(-0.35, -0.36, -0.19, -0.55, 0.08, -0.55);
  s.bezierCurveTo(0.28, -0.55, 0.43, -0.46, 0.53, -0.3);
  s.lineTo(0.59, -0.35);
  s.bezierCurveTo(0.46, -0.56, 0.27, -0.68, 0.01, -0.68);
  s.bezierCurveTo(-0.38, -0.68, -0.63, -0.4, -0.63, 0.0);
  s.bezierCurveTo(-0.63, 0.4, -0.36, 0.68, 0.04, 0.68);
  s.bezierCurveTo(0.21, 0.68, 0.36, 0.62, 0.43, 0.62);
  s.bezierCurveTo(0.47, 0.62, 0.49, 0.64, 0.51, 0.68);
  s.lineTo(0.57, 0.68);
  s.closePath();
  return s;
}

function shapeE(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.56, 0.66);
  s.lineTo(0.5, 0.66);
  s.lineTo(0.52, 0.33);
  s.lineTo(0.45, 0.33);
  s.bezierCurveTo(0.41, 0.49, 0.34, 0.54, 0.17, 0.54);
  s.lineTo(-0.18, 0.54);
  s.lineTo(-0.18, 0.07);
  s.lineTo(0.11, 0.07);
  s.bezierCurveTo(0.23, 0.07, 0.28, 0.12, 0.3, 0.24);
  s.lineTo(0.37, 0.24);
  s.lineTo(0.37, -0.22);
  s.lineTo(0.3, -0.22);
  s.bezierCurveTo(0.28, -0.09, 0.23, -0.05, 0.11, -0.05);
  s.lineTo(-0.18, -0.05);
  s.lineTo(-0.18, -0.53);
  s.lineTo(0.2, -0.53);
  s.bezierCurveTo(0.37, -0.53, 0.45, -0.47, 0.53, -0.3);
  s.lineTo(0.6, -0.3);
  s.lineTo(0.53, -0.66);
  s.lineTo(-0.56, -0.66);
  s.lineTo(-0.56, -0.58);
  s.bezierCurveTo(-0.46, -0.58, -0.43, -0.54, -0.43, -0.44);
  s.lineTo(-0.43, 0.44);
  s.bezierCurveTo(-0.43, 0.54, -0.46, 0.58, -0.56, 0.58);
  s.closePath();
  return s;
}

function shapeB(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.52, 0.66);
  s.lineTo(0.06, 0.66);
  s.bezierCurveTo(0.35, 0.66, 0.51, 0.54, 0.51, 0.34);
  s.bezierCurveTo(0.51, 0.18, 0.4, 0.08, 0.22, 0.03);
  s.bezierCurveTo(0.45, -0.01, 0.57, -0.14, 0.57, -0.32);
  s.bezierCurveTo(0.57, -0.53, 0.39, -0.66, 0.07, -0.66);
  s.lineTo(-0.52, -0.66);
  s.lineTo(-0.52, -0.58);
  s.bezierCurveTo(-0.42, -0.58, -0.39, -0.54, -0.39, -0.44);
  s.lineTo(-0.39, 0.44);
  s.bezierCurveTo(-0.39, 0.54, -0.42, 0.58, -0.52, 0.58);
  s.closePath();

  const h1 = new THREE.Path();
  h1.moveTo(-0.14, 0.54);
  h1.lineTo(-0.14, 0.08);
  h1.lineTo(0.03, 0.08);
  h1.bezierCurveTo(0.19, 0.08, 0.27, 0.16, 0.27, 0.31);
  h1.bezierCurveTo(0.27, 0.46, 0.18, 0.54, 0.01, 0.54);
  h1.closePath();

  const h2 = new THREE.Path();
  h2.moveTo(-0.14, -0.04);
  h2.lineTo(-0.14, -0.54);
  h2.lineTo(0.04, -0.54);
  h2.bezierCurveTo(0.22, -0.54, 0.31, -0.45, 0.31, -0.29);
  h2.bezierCurveTo(0.31, -0.13, 0.21, -0.04, 0.03, -0.04);
  h2.closePath();

  s.holes.push(h1, h2);
  return s;
}

function shapeN(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.62, 0.66);
  s.lineTo(-0.25, 0.66);
  s.lineTo(0.32, -0.25);
  s.lineTo(0.32, 0.44);
  s.bezierCurveTo(0.32, 0.54, 0.28, 0.58, 0.17, 0.58);
  s.lineTo(0.17, 0.66);
  s.lineTo(0.61, 0.66);
  s.lineTo(0.61, 0.58);
  s.bezierCurveTo(0.51, 0.58, 0.47, 0.54, 0.47, 0.44);
  s.lineTo(0.47, -0.67);
  s.lineTo(0.38, -0.67);
  s.lineTo(-0.31, 0.4);
  s.lineTo(-0.31, -0.44);
  s.bezierCurveTo(-0.31, -0.54, -0.27, -0.58, -0.16, -0.58);
  s.lineTo(-0.16, -0.66);
  s.lineTo(-0.62, -0.66);
  s.lineTo(-0.62, -0.58);
  s.bezierCurveTo(-0.51, -0.58, -0.46, -0.54, -0.46, -0.44);
  s.lineTo(-0.46, 0.46);
  s.bezierCurveTo(-0.52, 0.55, -0.55, 0.58, -0.62, 0.58);
  s.closePath();
  return s;
}

function shapeQ(): THREE.Shape {
  const s = new THREE.Shape();
  // Outer oval + tail at bottom-right
  s.moveTo(0.0, 0.68);
  s.bezierCurveTo(0.4, 0.68, 0.66, 0.39, 0.66, 0.0);
  s.bezierCurveTo(0.66, -0.31, 0.49, -0.55, 0.22, -0.64);
  s.bezierCurveTo(0.31, -0.77, 0.45, -0.84, 0.62, -0.82);
  s.lineTo(0.64, -0.9);
  s.bezierCurveTo(0.38, -0.95, 0.14, -0.87, -0.02, -0.68);
  s.bezierCurveTo(-0.41, -0.67, -0.66, -0.39, -0.66, 0.0);
  s.bezierCurveTo(-0.66, 0.39, -0.4, 0.68, 0.0, 0.68);
  s.closePath();

  const hole = new THREE.Path();
  hole.moveTo(0.0, 0.55);
  hole.bezierCurveTo(-0.23, 0.55, -0.38, 0.34, -0.38, 0.0);
  hole.bezierCurveTo(-0.38, -0.34, -0.23, -0.55, 0.0, -0.55);
  hole.bezierCurveTo(0.23, -0.55, 0.38, -0.34, 0.38, 0.0);
  hole.bezierCurveTo(0.38, 0.34, 0.23, 0.55, 0.0, 0.55);
  hole.closePath();
  s.holes.push(hole);
  return s;
}

function shapeU(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.62, 0.66);
  s.lineTo(-0.12, 0.66);
  s.lineTo(-0.12, 0.58);
  s.bezierCurveTo(-0.22, 0.58, -0.25, 0.54, -0.25, 0.44);
  s.lineTo(-0.25, -0.17);
  s.bezierCurveTo(-0.25, -0.42, -0.13, -0.53, 0.06, -0.53);
  s.bezierCurveTo(0.26, -0.53, 0.37, -0.41, 0.37, -0.16);
  s.lineTo(0.37, 0.44);
  s.bezierCurveTo(0.37, 0.54, 0.33, 0.58, 0.21, 0.58);
  s.lineTo(0.21, 0.66);
  s.lineTo(0.64, 0.66);
  s.lineTo(0.64, 0.58);
  s.bezierCurveTo(0.54, 0.58, 0.51, 0.54, 0.51, 0.44);
  s.lineTo(0.51, -0.16);
  s.bezierCurveTo(0.51, -0.5, 0.31, -0.68, 0.0, -0.68);
  s.bezierCurveTo(-0.32, -0.68, -0.5, -0.51, -0.5, -0.17);
  s.lineTo(-0.5, 0.44);
  s.bezierCurveTo(-0.5, 0.54, -0.53, 0.58, -0.62, 0.58);
  s.closePath();
  return s;
}

function shapeT(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-0.56, 0.66);
  s.lineTo(0.56, 0.66);
  s.lineTo(0.58, 0.31);
  s.lineTo(0.51, 0.31);
  s.bezierCurveTo(0.47, 0.49, 0.41, 0.54, 0.25, 0.54);
  s.lineTo(0.13, 0.54);
  s.lineTo(0.13, -0.44);
  s.bezierCurveTo(0.13, -0.54, 0.17, -0.58, 0.29, -0.58);
  s.lineTo(0.29, -0.66);
  s.lineTo(-0.29, -0.66);
  s.lineTo(-0.29, -0.58);
  s.bezierCurveTo(-0.17, -0.58, -0.13, -0.54, -0.13, -0.44);
  s.lineTo(-0.13, 0.54);
  s.lineTo(-0.25, 0.54);
  s.bezierCurveTo(-0.41, 0.54, -0.47, 0.49, -0.51, 0.31);
  s.lineTo(-0.58, 0.31);
  s.closePath();
  return s;
}

/* ===========================
   ARCHITECTURAL & ORNAMENT SHAPES
   =========================== */

function shapeArchRibbon(side: 1 | -1): THREE.Shape {
  // Left or right sweeping curved arch from behind crown down to above S / M
  const s = new THREE.Shape();
  const sgn = side;
  s.moveTo(sgn * 1.12, 2.38);
  s.bezierCurveTo(sgn * 2.55, 2.12, sgn * 3.72, 1.56, sgn * 4.44, 0.72);
  s.lineTo(sgn * 4.24, 0.72);
  s.bezierCurveTo(sgn * 3.55, 1.45, sgn * 2.45, 1.98, sgn * 1.12, 2.22);
  s.closePath();
  return s;
}

function shapePalaceSilhouette(): THREE.Shape[] {
  const shapes: THREE.Shape[] = [];

  // Central onion dome with inner pointed Mughal arch cutout + side wing sweeps + flanking domes
  const main = new THREE.Shape();
  // Start left wing tip
  main.moveTo(-2.78, 0.88);
  main.bezierCurveTo(-2.35, 1.02, -1.9, 1.09, -1.42, 1.07);
  // Left minaret base join
  main.lineTo(-1.42, 1.07);
  main.lineTo(-1.26, 1.07);
  // Left smaller onion dome
  main.bezierCurveTo(-1.31, 1.18, -1.28, 1.32, -1.16, 1.4);
  main.bezierCurveTo(-1.05, 1.47, -1.03, 1.53, -1.02, 1.62);
  main.lineTo(-1.0, 1.62);
  main.bezierCurveTo(-0.99, 1.53, -0.97, 1.47, -0.86, 1.4);
  main.bezierCurveTo(-0.74, 1.32, -0.72, 1.18, -0.77, 1.08);
  // Bridge to central dome arch
  main.lineTo(-0.56, 1.08);
  main.lineTo(-0.56, 1.24);
  // Central large onion dome outer contour
  main.bezierCurveTo(-0.72, 1.44, -0.68, 1.72, -0.38, 1.9);
  main.bezierCurveTo(-0.14, 2.04, -0.04, 2.13, -0.015, 2.3);
  main.lineTo(0.015, 2.3);
  main.bezierCurveTo(0.04, 2.13, 0.14, 2.04, 0.38, 1.9);
  main.bezierCurveTo(0.68, 1.72, 0.72, 1.44, 0.56, 1.24);
  main.lineTo(0.56, 1.08);
  // Right smaller onion dome
  main.lineTo(0.77, 1.08);
  main.bezierCurveTo(0.72, 1.18, 0.74, 1.32, 0.86, 1.4);
  main.bezierCurveTo(0.97, 1.47, 0.99, 1.53, 1.0, 1.62);
  main.lineTo(1.02, 1.62);
  main.bezierCurveTo(1.03, 1.53, 1.05, 1.47, 1.16, 1.4);
  main.bezierCurveTo(1.28, 1.32, 1.31, 1.18, 1.26, 1.07);
  main.lineTo(1.42, 1.07);
  // Right wing tip
  main.bezierCurveTo(1.9, 1.09, 2.35, 1.02, 2.78, 0.88);
  // Lower scalloped underside right -> left
  main.bezierCurveTo(2.3, 0.92, 1.78, 0.9, 1.38, 0.75);
  // Right scalloped arches under small dome
  main.bezierCurveTo(1.25, 0.9, 1.08, 0.9, 0.98, 0.78);
  main.bezierCurveTo(0.86, 0.92, 0.68, 0.92, 0.58, 0.78);
  // Right pillar foot of central arch
  main.lineTo(0.46, 0.78);
  main.lineTo(0.46, 1.16);
  main.lineTo(0.37, 1.16);
  main.lineTo(0.37, 0.84);
  main.lineTo(0.31, 0.84);
  // Central pointed Mughal arch inner cutout opening (open at bottom!)
  main.lineTo(0.31, 1.22);
  main.bezierCurveTo(0.35, 1.42, 0.22, 1.61, 0.0, 1.77);
  main.bezierCurveTo(-0.22, 1.61, -0.35, 1.42, -0.31, 1.22);
  main.lineTo(-0.31, 0.84);
  main.lineTo(-0.37, 0.84);
  main.lineTo(-0.37, 1.16);
  main.lineTo(-0.46, 1.16);
  main.lineTo(-0.46, 0.78);
  main.lineTo(-0.58, 0.78);
  // Left scalloped arches under small dome
  main.bezierCurveTo(-0.68, 0.92, -0.86, 0.92, -0.98, 0.78);
  main.bezierCurveTo(-1.08, 0.9, -1.25, 0.9, -1.38, 0.75);
  main.bezierCurveTo(-1.78, 0.9, -2.3, 0.92, -2.78, 0.88);
  main.closePath();

  shapes.push(main);

  // Two slender minarets at x = -1.46 and x = +1.46
  for (const sgn of [-1, 1]) {
    const cx = sgn * 1.46;
    const min = new THREE.Shape();
    min.moveTo(cx - 0.075, 1.02);
    min.lineTo(cx - 0.07, 1.34);
    min.lineTo(cx - 0.105, 1.36);
    min.lineTo(cx - 0.105, 1.41);
    min.lineTo(cx - 0.06, 1.42);
    min.lineTo(cx - 0.055, 1.62);
    min.lineTo(cx - 0.09, 1.64);
    min.lineTo(cx - 0.09, 1.68);
    min.lineTo(cx - 0.05, 1.69);
    // Minaret cupola dome
    min.bezierCurveTo(cx - 0.075, 1.75, cx - 0.055, 1.83, cx - 0.01, 1.88);
    min.lineTo(cx, 1.96);
    min.lineTo(cx + 0.01, 1.88);
    min.bezierCurveTo(cx + 0.055, 1.83, cx + 0.075, 1.75, cx + 0.05, 1.69);
    min.lineTo(cx + 0.09, 1.68);
    min.lineTo(cx + 0.09, 1.64);
    min.lineTo(cx + 0.055, 1.62);
    min.lineTo(cx + 0.06, 1.42);
    min.lineTo(cx + 0.105, 1.41);
    min.lineTo(cx + 0.105, 1.36);
    min.lineTo(cx + 0.07, 1.34);
    min.lineTo(cx + 0.075, 1.02);
    min.closePath();
    shapes.push(min);
  }

  return shapes;
}

function shapeSideSpear(width: number, halfHeight: number): THREE.Shape {
  // Tapered needle/lance rule flanking PALACE and bottom scroll
  const s = new THREE.Shape();
  s.moveTo(-width / 2, 0);
  s.lineTo(-width * 0.15, halfHeight);
  s.lineTo(width * 0.42, halfHeight * 0.92);
  s.lineTo(width / 2, 0);
  s.lineTo(width * 0.42, -halfHeight * 0.92);
  s.lineTo(-width * 0.15, -halfHeight);
  s.closePath();
  return s;
}

function shapeBanquetPlaqueOuter(): THREE.Shape {
  // Ornate Mughal cartouche plaque with concave corner notches & pointed diamond end-tabs
  const w = 3.55;
  const h = 0.47;
  const c = 0.14;
  const tab = 0.36;
  const s = new THREE.Shape();

  s.moveTo(-w + c, h);
  s.lineTo(w - c, h);
  // Top-right concave notch
  s.quadraticCurveTo(w - c, h - c, w, h - c);
  s.lineTo(w, 0.16);
  // Right pointed end-tab
  s.quadraticCurveTo(w + 0.12, 0.15, w + tab, 0);
  s.quadraticCurveTo(w + 0.12, -0.15, w, -0.16);
  s.lineTo(w, -h + c);
  // Bottom-right concave notch
  s.quadraticCurveTo(w - c, -h + c, w - c, -h);
  s.lineTo(-w + c, -h);
  // Bottom-left concave notch
  s.quadraticCurveTo(-w + c, -h + c, -w, -h + c);
  s.lineTo(-w, -0.16);
  // Left pointed end-tab
  s.quadraticCurveTo(-w - 0.12, -0.15, -w - tab, 0);
  s.quadraticCurveTo(-w - 0.12, 0.15, -w, 0.16);
  s.lineTo(-w, h - c);
  // Top-left concave notch
  s.quadraticCurveTo(-w + c, h - c, -w + c, h);
  s.closePath();
  return s;
}

function shapeBanquetRecessAndLetters(): THREE.Shape {
  // Inner recessed panel of plaque, with BANQUET letters + 2 four-point diamond stars punched out
  // so a darker antique-bronze backing plate shows cleanly inside the engraved letters
  const w = 3.45;
  const h = 0.39;
  const c = 0.13;
  const s = new THREE.Shape();

  s.moveTo(-w + c, h);
  s.lineTo(w - c, h);
  s.quadraticCurveTo(w - c, h - c, w, h - c);
  s.lineTo(w, 0.12);
  s.quadraticCurveTo(w + 0.08, 0.09, w + 0.19, 0);
  s.quadraticCurveTo(w + 0.08, -0.09, w, -0.12);
  s.lineTo(w, -h + c);
  s.quadraticCurveTo(w - c, -h + c, w - c, -h);
  s.lineTo(-w + c, -h);
  s.quadraticCurveTo(-w + c, -h + c, -w, -h + c);
  s.lineTo(-w, -0.12);
  s.quadraticCurveTo(-w - 0.08, -0.09, -w - 0.19, 0);
  s.quadraticCurveTo(-w - 0.08, 0.09, -w, 0.12);
  s.lineTo(-w, h - c);
  s.quadraticCurveTo(-w + c, h - c, -w + c, h);
  s.closePath();

  // Four-point star holes on left and right of BANQUET
  for (const sx of [-3.12, 3.12]) {
    const star = new THREE.Path();
    const rOut = 0.115;
    const rIn = 0.042;
    star.moveTo(sx, rOut);
    star.lineTo(sx + rIn, rIn);
    star.lineTo(sx + rOut, 0);
    star.lineTo(sx + rIn, -rIn);
    star.lineTo(sx, -rOut);
    star.lineTo(sx - rIn, -rIn);
    star.lineTo(sx - rOut, 0);
    star.lineTo(sx - rIn, rIn);
    star.closePath();
    s.holes.push(star);
  }

  return s;
}

function shapeFleurScrollwork(): THREE.Shape[] {
  const shapes: THREE.Shape[] = [];

  // Central fleur-de-lis crest pointing up and pointed acanthus drop at bottom
  const center = new THREE.Shape();
  center.moveTo(0, 0.56);
  center.bezierCurveTo(0.11, 0.42, 0.17, 0.25, 0.11, 0.08);
  center.bezierCurveTo(0.22, 0.2, 0.34, 0.23, 0.41, 0.14);
  center.bezierCurveTo(0.35, 0.04, 0.22, -0.04, 0.09, -0.09);
  center.bezierCurveTo(0.24, -0.1, 0.39, -0.18, 0.45, -0.29);
  center.bezierCurveTo(0.33, -0.32, 0.19, -0.29, 0.09, -0.22);
  center.bezierCurveTo(0.16, -0.34, 0.22, -0.45, 0.27, -0.54);
  center.bezierCurveTo(0.15, -0.55, 0.07, -0.5, 0.04, -0.43);
  center.lineTo(0, -0.68);
  center.lineTo(-0.04, -0.43);
  center.bezierCurveTo(-0.07, -0.5, -0.15, -0.55, -0.27, -0.54);
  center.bezierCurveTo(-0.22, -0.45, -0.16, -0.34, -0.09, -0.22);
  center.bezierCurveTo(-0.19, -0.29, -0.33, -0.32, -0.45, -0.29);
  center.bezierCurveTo(-0.39, -0.18, -0.24, -0.1, -0.09, -0.09);
  center.bezierCurveTo(-0.22, -0.04, -0.35, 0.04, -0.41, 0.14);
  center.bezierCurveTo(-0.34, 0.23, -0.22, 0.2, -0.11, 0.08);
  center.bezierCurveTo(-0.17, 0.25, -0.11, 0.42, 0, 0.56);
  center.closePath();
  shapes.push(center);

  // Left and right mirrored baroque S-scrolls + secondary inner curls
  for (const sgn of [-1, 1]) {
    // Primary sweeping S-volute scroll
    const scroll = new THREE.Shape();
    scroll.moveTo(sgn * 0.18, -0.28);
    scroll.bezierCurveTo(sgn * 0.36, 0.18, sgn * 0.78, 0.38, sgn * 1.24, 0.24);
    scroll.bezierCurveTo(sgn * 1.56, 0.14, sgn * 1.76, -0.12, sgn * 2.02, -0.12);
    scroll.bezierCurveTo(sgn * 2.18, -0.12, sgn * 2.26, 0.02, sgn * 2.2, 0.14);
    scroll.bezierCurveTo(sgn * 2.15, 0.24, sgn * 2.03, 0.25, sgn * 1.98, 0.16);
    scroll.bezierCurveTo(sgn * 1.95, 0.1, sgn * 1.99, 0.03, sgn * 2.06, 0.04);
    scroll.bezierCurveTo(sgn * 2.1, 0.08, sgn * 2.06, 0.14, sgn * 2.02, 0.12);
    scroll.bezierCurveTo(sgn * 2.05, 0.19, sgn * 2.14, 0.17, sgn * 2.13, 0.08);
    scroll.bezierCurveTo(sgn * 2.12, -0.01, sgn * 2.01, -0.02, sgn * 1.91, 0.04);
    scroll.bezierCurveTo(sgn * 1.84, 0.09, sgn * 1.82, 0.2, sgn * 1.91, 0.29);
    scroll.bezierCurveTo(sgn * 2.03, 0.4, sgn * 2.27, 0.36, sgn * 2.34, 0.15);
    scroll.bezierCurveTo(sgn * 2.41, -0.08, sgn * 2.23, -0.3, sgn * 1.96, -0.3);
    scroll.bezierCurveTo(sgn * 1.63, -0.3, sgn * 1.44, -0.02, sgn * 1.15, 0.08);
    scroll.bezierCurveTo(sgn * 0.82, 0.19, sgn * 0.48, 0.03, sgn * 0.3, -0.34);
    scroll.closePath();
    shapes.push(scroll);

    // Inner counter-curl beneath the main arch of the scroll
    const inner = new THREE.Shape();
    inner.moveTo(sgn * 0.44, -0.26);
    inner.bezierCurveTo(sgn * 0.58, -0.04, sgn * 0.88, 0.03, sgn * 1.07, -0.12);
    inner.bezierCurveTo(sgn * 1.2, -0.22, sgn * 1.18, -0.41, sgn * 1.01, -0.45);
    inner.bezierCurveTo(sgn * 0.87, -0.48, sgn * 0.76, -0.37, sgn * 0.8, -0.25);
    inner.bezierCurveTo(sgn * 0.83, -0.17, sgn * 0.93, -0.16, sgn * 0.97, -0.23);
    inner.bezierCurveTo(sgn * 0.92, -0.26, sgn * 0.88, -0.23, sgn * 0.89, -0.29);
    inner.bezierCurveTo(sgn * 0.9, -0.35, sgn * 0.99, -0.36, sgn * 1.04, -0.3);
    inner.bezierCurveTo(sgn * 1.08, -0.23, sgn * 1.04, -0.13, sgn * 0.92, -0.1);
    inner.bezierCurveTo(sgn * 0.76, -0.07, sgn * 0.61, -0.17, sgn * 0.53, -0.34);
    inner.closePath();
    shapes.push(inner);

    // Secondary outer under-curl
    const under = new THREE.Shape();
    under.moveTo(sgn * 1.18, -0.12);
    under.bezierCurveTo(sgn * 1.32, -0.06, sgn * 1.5, -0.14, sgn * 1.55, -0.29);
    under.bezierCurveTo(sgn * 1.59, -0.42, sgn * 1.47, -0.52, sgn * 1.34, -0.48);
    under.bezierCurveTo(sgn * 1.24, -0.45, sgn * 1.21, -0.34, sgn * 1.28, -0.28);
    under.bezierCurveTo(sgn * 1.33, -0.31, sgn * 1.32, -0.38, sgn * 1.38, -0.38);
    under.bezierCurveTo(sgn * 1.44, -0.38, sgn * 1.46, -0.31, sgn * 1.42, -0.24);
    under.bezierCurveTo(sgn * 1.37, -0.17, sgn * 1.26, -0.16, sgn * 1.17, -0.21);
    under.closePath();
    shapes.push(under);
  }

  return shapes;
}

/* ===========================
   3D ROYAL CROWN COMPONENT
   =========================== */

function RoyalCrown({
  goldMaterial,
  darkGoldMaterial,
  diamondMaterial,
}: {
  goldMaterial: THREE.Material;
  darkGoldMaterial: THREE.Material;
  diamondMaterial: THREE.Material;
}) {
  // Crown sits centered at y = 2.55, tilted slightly to reveal inner rim like in the artwork
  const crownParts = useMemo(() => {
    const rBot = 1.18;
    const rMid = 1.28;
    const bandH = 0.44;

    // 1. Lower crown circlet band (hollow conical ring with beaded rims)
    const bandOuter = new THREE.CylinderGeometry(rMid, rBot, bandH, 64, 1, true);
    const bandInner = new THREE.CylinderGeometry(rMid * 0.9, rBot * 0.9, bandH, 64, 1, true);
    // Flip inner normals
    bandInner.scale(-1, 1, 1);

    const rimBot = new THREE.TorusGeometry(rBot, 0.052, 16, 64);
    rimBot.rotateX(Math.PI / 2);

    const rimMid = new THREE.TorusGeometry(rMid, 0.048, 16, 64);
    rimMid.rotateX(Math.PI / 2);

    const rimSub = new THREE.TorusGeometry((rBot + rMid) * 0.5, 0.03, 12, 64);
    rimSub.rotateX(Math.PI / 2);

    // 2. Crown points around front and back (8 points around full 360° crown)
    // Angle 0 = front (+Z). Front peak has royal fleur-de-lis; other peaks have pearl finials.
    const numPeaks = 8;
    const peakShape = new THREE.Shape();
    const halfArc = 0.48;
    peakShape.moveTo(-halfArc, 0);
    peakShape.quadraticCurveTo(-halfArc * 0.42, 0.16, 0, 0.68);
    peakShape.quadraticCurveTo(halfArc * 0.42, 0.16, halfArc, 0);
    peakShape.closePath();

    const tallPeakShape = new THREE.Shape();
    tallPeakShape.moveTo(-0.54, 0);
    tallPeakShape.quadraticCurveTo(-0.22, 0.22, 0, 0.88);
    tallPeakShape.quadraticCurveTo(0.22, 0.22, 0.54, 0);
    tallPeakShape.closePath();

    const peakGeom = makeExtrude(peakShape, {
      depth: 0.1,
      bevelThickness: 0.025,
      bevelSize: 0.022,
      bevelSegments: 3,
      curveSegments: 18,
    });

    const tallPeakGeom = makeExtrude(tallPeakShape, {
      depth: 0.12,
      bevelThickness: 0.03,
      bevelSize: 0.026,
      bevelSegments: 3,
      curveSegments: 20,
    });

    // Fleur-de-lis finial atop the central front peak
    const fleur = new THREE.Shape();
    fleur.moveTo(0, 0.46);
    fleur.bezierCurveTo(0.11, 0.34, 0.13, 0.18, 0.07, 0.06);
    fleur.bezierCurveTo(0.18, 0.16, 0.33, 0.17, 0.37, 0.05);
    fleur.bezierCurveTo(0.32, -0.05, 0.18, -0.07, 0.08, -0.05);
    fleur.lineTo(0.12, -0.14);
    fleur.lineTo(-0.12, -0.14);
    fleur.lineTo(-0.08, -0.05);
    fleur.bezierCurveTo(-0.18, -0.07, -0.32, -0.05, -0.37, 0.05);
    fleur.bezierCurveTo(-0.33, 0.17, -0.18, 0.16, -0.07, 0.06);
    fleur.bezierCurveTo(-0.13, 0.18, -0.11, 0.34, 0, 0.46);
    fleur.closePath();

    const fleurGeom = makeExtrude(fleur, {
      depth: 0.11,
      bevelThickness: 0.026,
      bevelSize: 0.022,
      bevelSegments: 3,
      curveSegments: 18,
    });

    const pearlGeom = new THREE.SphereGeometry(0.095, 20, 20);
    const diamondGeom = new THREE.OctahedronGeometry(0.105, 0);
    const smallDiamondGeom = new THREE.OctahedronGeometry(0.065, 0);
    const settingGeom = new THREE.BoxGeometry(0.17, 0.17, 0.07);

    // Interior cap liner
    const innerDisk = new THREE.CylinderGeometry(rMid * 0.91, rBot * 0.89, bandH * 0.94, 48);

    const peaks: Array<{
      angle: number;
      x: number;
      z: number;
      isFront: boolean;
      flare: number;
    }> = [];

    for (let i = 0; i < numPeaks; i++) {
      const angle = (i / numPeaks) * Math.PI * 2;
      const isFront = i === 0;
      const r = rMid * 0.99;
      peaks.push({
        angle,
        x: Math.sin(angle) * r,
        z: Math.cos(angle) * r,
        isFront,
        flare: 0.24,
      });
    }

    // Band jewel positions (16 around band)
    const bandJewels: Array<{ angle: number; x: number; z: number; big: boolean }> = [];
    const rBandMid = (rBot + rMid) * 0.5 + 0.03;
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      bandJewels.push({
        angle,
        x: Math.sin(angle) * rBandMid,
        z: Math.cos(angle) * rBandMid,
        big: i % 2 === 0,
      });
    }

    return {
      rBot,
      rMid,
      bandH,
      bandOuter,
      bandInner,
      innerDisk,
      rimBot,
      rimMid,
      rimSub,
      peakGeom,
      tallPeakGeom,
      fleurGeom,
      pearlGeom,
      diamondGeom,
      smallDiamondGeom,
      settingGeom,
      peaks,
      bandJewels,
    };
  }, []);

  return (
    <group position={[0, 2.52, 0.02]} rotation={[-0.14, 0, 0]} scale={[1.18, 0.96, 0.52]}>
      {/* Outer & inner gold circlet */}
      <mesh geometry={crownParts.bandOuter} material={goldMaterial} position={[0, 0.22, 0]} />
      <mesh geometry={crownParts.bandInner} material={darkGoldMaterial} position={[0, 0.22, 0]} />
      <mesh geometry={crownParts.innerDisk} material={darkGoldMaterial} position={[0, 0.24, 0]} />

      {/* Molded circlet torus rims */}
      <mesh geometry={crownParts.rimBot} material={goldMaterial} position={[0, 0, 0]} />
      <mesh geometry={crownParts.rimSub} material={goldMaterial} position={[0, 0.09, 0]} />
      <mesh geometry={crownParts.rimSub} material={goldMaterial} position={[0, 0.35, 0]} />
      <mesh geometry={crownParts.rimMid} material={goldMaterial} position={[0, 0.44, 0]} />

      {/* Jewels along the circlet band */}
      {crownParts.bandJewels.map((j, idx) => (
        <group
          key={`bj-${idx}`}
          position={[j.x, 0.22, j.z]}
          rotation={[0, j.angle, 0]}
        >
          {j.big ? (
            <>
              <mesh
                geometry={crownParts.settingGeom}
                material={goldMaterial}
                rotation={[0, 0, Math.PI / 4]}
              />
              <mesh
                geometry={crownParts.diamondGeom}
                material={diamondMaterial}
                position={[0, 0, 0.045]}
                scale={[1, 1, 0.65]}
              />
            </>
          ) : (
            <mesh
              geometry={crownParts.smallDiamondGeom}
              material={diamondMaterial}
              position={[0, 0, 0.03]}
              scale={[1, 1, 0.6]}
            />
          )}
        </group>
      ))}

      {/* Crown spikes, pearls, central fleur-de-lis & peak diamonds */}
      {crownParts.peaks.map((p, idx) => (
        <group
          key={`pk-${idx}`}
          position={[p.x, 0.43, p.z]}
          rotation={[0, p.angle, 0]}
        >
          <group rotation={[p.flare, 0, 0]}>
            <mesh
              geometry={p.isFront ? crownParts.tallPeakGeom : crownParts.peakGeom}
              material={goldMaterial}
            />
            {/* Diamond inset on each crown point */}
            <mesh
              geometry={crownParts.settingGeom}
              material={goldMaterial}
              position={[0, p.isFront ? 0.3 : 0.23, 0.05]}
              rotation={[0, 0, Math.PI / 4]}
              scale={p.isFront ? 1.05 : 0.85}
            />
            <mesh
              geometry={crownParts.diamondGeom}
              material={diamondMaterial}
              position={[0, p.isFront ? 0.3 : 0.23, 0.095]}
              scale={p.isFront ? [1.05, 1.05, 0.65] : [0.85, 0.85, 0.6]}
            />

            {/* Finial at peak tip */}
            {p.isFront ? (
              <mesh
                geometry={crownParts.fleurGeom}
                material={goldMaterial}
                position={[0, 0.94, 0]}
              />
            ) : (
              <mesh
                geometry={crownParts.pearlGeom}
                material={goldMaterial}
                position={[0, 0.72, 0]}
              />
            )}
          </group>
        </group>
      ))}
    </group>
  );
}

/* ===========================
   MAIN 3D LOGO COMPONENT
   =========================== */

export function Model128ec132() {
  const materials = useMemo(() => {
    const royalGold = new THREE.MeshStandardMaterial({
      name: 'royal_gold',
      color: new THREE.Color('#f0bc42'),
      metalness: 0.92,
      roughness: 0.22,
    });

    const brightBevelGold = new THREE.MeshStandardMaterial({
      name: 'bright_bevel_gold',
      color: new THREE.Color('#ffd978'),
      metalness: 0.95,
      roughness: 0.16,
    });

    const recessedGold = new THREE.MeshStandardMaterial({
      name: 'recessed_plaque_gold',
      color: new THREE.Color('#e2aa34'),
      metalness: 0.88,
      roughness: 0.28,
    });

    const antiqueBronze = new THREE.MeshStandardMaterial({
      name: 'engraved_banquet_bronze',
      color: new THREE.Color('#1d1307'),
      metalness: 0.55,
      roughness: 0.45,
    });

    const crownDiamond = new THREE.MeshPhysicalMaterial({
      name: 'crown_diamond_gem',
      color: new THREE.Color('#ffffff'),
      emissive: new THREE.Color('#fff6dc'),
      emissiveIntensity: 0.18,
      metalness: 0.08,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
    });

    return {
      royalGold,
      brightBevelGold,
      recessedGold,
      antiqueBronze,
      crownDiamond,
    };
  }, []);

  const geometries = useMemo(() => {
    // 1. Main "SHAMIM" letters (large S drop-cap + bold H A M I M)
    const shamimDepth = 0.36;
    const shamimSpec: ExtrudeSpec = {
      depth: shamimDepth,
      bevelThickness: 0.055,
      bevelSize: 0.045,
      bevelSegments: 5,
      curveSegments: 32,
    };

    const geomS = makeExtrude(shapeS(), {
      ...shamimSpec,
      depth: 0.4,
      bevelThickness: 0.06,
      bevelSize: 0.048,
    });
    const geomH = makeExtrude(shapeH(), shamimSpec);
    const geomA = makeExtrude(shapeA(), shamimSpec);
    const geomM = makeExtrude(shapeM(), shamimSpec);
    const geomI = makeExtrude(shapeI(), shamimSpec);

    // 2. "PALACE" letters
    const palaceSpec: ExtrudeSpec = {
      depth: 0.28,
      bevelThickness: 0.042,
      bevelSize: 0.034,
      bevelSegments: 4,
      curveSegments: 28,
    };
    const geomP = makeExtrude(shapeP(), palaceSpec);
    const geomApal = makeExtrude(shapeA(), palaceSpec);
    const geomL = makeExtrude(shapeL(), palaceSpec);
    const geomC = makeExtrude(shapeC(), palaceSpec);
    const geomE = makeExtrude(shapeE(), palaceSpec);

    // 3. "BANQUET" dark inlaid letters on the golden plaque
    const banquetSpec: ExtrudeSpec = {
      depth: 0.07,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 2,
      curveSegments: 22,
    };
    const geomBanB = makeExtrude(shapeB(), banquetSpec);
    const geomBanA = makeExtrude(shapeA(), banquetSpec);
    const geomBanN = makeExtrude(shapeN(), banquetSpec);
    const geomBanQ = makeExtrude(shapeQ(), banquetSpec);
    const geomBanU = makeExtrude(shapeU(), banquetSpec);
    const geomBanE = makeExtrude(shapeE(), banquetSpec);
    const geomBanT = makeExtrude(shapeT(), banquetSpec);

    // 4. Sweeping side arches from crown to SHAMIM
    const archLeft = makeExtrude(shapeArchRibbon(-1), {
      depth: 0.22,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 36,
    });
    const archRight = makeExtrude(shapeArchRibbon(1), {
      depth: 0.22,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 36,
    });

    // 5. Mughal palace dome & minaret silhouette
    const palaceSilhouette = makeExtrude(shapePalaceSilhouette(), {
      depth: 0.22,
      bevelThickness: 0.035,
      bevelSize: 0.028,
      bevelSegments: 4,
      curveSegments: 30,
    });

    // 6. Tapered horizontal lance rules flanking PALACE and bottom scrollwork
    const palaceSpear = makeExtrude(shapeSideSpear(1.58, 0.055), {
      depth: 0.18,
      bevelThickness: 0.03,
      bevelSize: 0.022,
      bevelSegments: 3,
      curveSegments: 12,
    });

    const bottomSpear = makeExtrude(shapeSideSpear(2.92, 0.042), {
      depth: 0.16,
      bevelThickness: 0.025,
      bevelSize: 0.018,
      bevelSegments: 3,
      curveSegments: 12,
    });

    // 7. BANQUET cartouche plaque: raised outer frame, recessed gold face (with star holes), dark backing
    const plaqueOuter = makeExtrude(shapeBanquetPlaqueOuter(), {
      depth: 0.2,
      bevelThickness: 0.038,
      bevelSize: 0.032,
      bevelSegments: 4,
      curveSegments: 24,
    });

    const plaqueFace = makeExtrude(shapeBanquetRecessAndLetters(), {
      depth: 0.08,
      bevelThickness: 0.018,
      bevelSize: 0.015,
      bevelSegments: 3,
      curveSegments: 24,
    });

    const plaqueDarkCore = makeExtrude(shapeBanquetPlaqueOuter(), {
      depth: 0.21,
      bevelThickness: 0,
      bevelSize: 0,
      curveSegments: 18,
    });

    // 8. Bottom baroque scrollwork & fleur-de-lis crest
    const scrollwork = makeExtrude(shapeFleurScrollwork(), {
      depth: 0.2,
      bevelThickness: 0.036,
      bevelSize: 0.028,
      bevelSegments: 4,
      curveSegments: 28,
    });

    return {
      geomS,
      geomH,
      geomA,
      geomM,
      geomI,
      geomP,
      geomApal,
      geomL,
      geomC,
      geomE,
      geomBanB,
      geomBanA,
      geomBanN,
      geomBanQ,
      geomBanU,
      geomBanE,
      geomBanT,
      archLeft,
      archRight,
      palaceSilhouette,
      palaceSpear,
      bottomSpear,
      plaqueOuter,
      plaqueFace,
      plaqueDarkCore,
      scrollwork,
    };
  }, []);

  // Layout positions matching the attached logo's exact proportions (aspect ~1.5 : 1)
  const shamimBaselineY = -0.02;
  const shamimScale = 1.04;

  const palaceY = -1.17;
  const palaceScale = 0.59;

  const banquetY = -2.14;
  const banquetLetterScale = 0.36;

  const scrollY = -3.02;

  return (
    <group name="shamim_palace_banquet_3d_logo">
      {/* 1. Jeweled 3D Royal Crown at top center */}
      <RoyalCrown
        goldMaterial={materials.brightBevelGold}
        darkGoldMaterial={materials.royalGold}
        diamondMaterial={materials.crownDiamond}
      />

      {/* 2. Sweeping left & right upper arch ribbons */}
      <mesh
        name="upper_arch_left"
        geometry={geometries.archLeft}
        material={materials.brightBevelGold}
      />
      <mesh
        name="upper_arch_right"
        geometry={geometries.archRight}
        material={materials.brightBevelGold}
      />

      {/* 3. Mughal Palace Domes, Arch & Minarets Silhouette */}
      <mesh
        name="palace_dome_silhouette"
        geometry={geometries.palaceSilhouette}
        material={materials.royalGold}
      />

      {/* 4. Primary Title: "SHAMIM" */}
      <group name="word_shamim" position={[0, shamimBaselineY, 0]}>
        {/* Oversized S drop-cap */}
        <mesh
          name="letter_S"
          geometry={geometries.geomS}
          material={materials.brightBevelGold}
          position={[-4.24, 0.03, 0.02]}
          scale={[1.18, 1.13, 1]}
        />
        {/* H */}
        <mesh
          name="letter_H"
          geometry={geometries.geomH}
          material={materials.royalGold}
          position={[-2.74, -0.03, 0]}
          scale={[1.14, shamimScale, 1]}
        />
        {/* A */}
        <mesh
          name="letter_A"
          geometry={geometries.geomA}
          material={materials.royalGold}
          position={[-1.18, -0.03, 0]}
          scale={[1.16, shamimScale, 1]}
        />
        {/* M */}
        <mesh
          name="letter_M_1"
          geometry={geometries.geomM}
          material={materials.royalGold}
          position={[0.56, -0.03, 0]}
          scale={[1.15, shamimScale, 1]}
        />
        {/* I */}
        <mesh
          name="letter_I"
          geometry={geometries.geomI}
          material={materials.royalGold}
          position={[2.0, -0.03, 0]}
          scale={[1.14, shamimScale, 1]}
        />
        {/* M */}
        <mesh
          name="letter_M_2"
          geometry={geometries.geomM}
          material={materials.royalGold}
          position={[3.45, -0.03, 0]}
          scale={[1.15, shamimScale, 1]}
        />
      </group>

      {/* 5. Secondary Title: "PALACE" + Flanking Tapered Spears */}
      <group name="word_palace_row" position={[0, palaceY, 0]}>
        {/* Left tapered spear */}
        <mesh
          name="palace_spear_left"
          geometry={geometries.palaceSpear}
          material={materials.brightBevelGold}
          position={[-4.12, 0, 0]}
          rotation={[0, 0, Math.PI]}
        />

        {/* P A L A C E */}
        <mesh
          name="palace_P"
          geometry={geometries.geomP}
          material={materials.royalGold}
          position={[-2.48, 0, 0]}
          scale={[0.68, palaceScale, 1]}
        />
        <mesh
          name="palace_A1"
          geometry={geometries.geomApal}
          material={materials.royalGold}
          position={[-1.48, 0, 0]}
          scale={[0.68, palaceScale, 1]}
        />
        <mesh
          name="palace_L"
          geometry={geometries.geomL}
          material={materials.royalGold}
          position={[-0.45, 0, 0]}
          scale={[0.68, palaceScale, 1]}
        />
        <mesh
          name="palace_A2"
          geometry={geometries.geomApal}
          material={materials.royalGold}
          position={[0.56, 0, 0]}
          scale={[0.68, palaceScale, 1]}
        />
        <mesh
          name="palace_C"
          geometry={geometries.geomC}
          material={materials.royalGold}
          position={[1.64, 0, 0]}
          scale={[0.68, palaceScale, 1]}
        />
        <mesh
          name="palace_E"
          geometry={geometries.geomE}
          material={materials.royalGold}
          position={[2.68, 0, 0]}
          scale={[0.68, palaceScale, 1]}
        />

        {/* Right tapered spear */}
        <mesh
          name="palace_spear_right"
          geometry={geometries.palaceSpear}
          material={materials.brightBevelGold}
          position={[4.16, 0, 0]}
        />
      </group>

      {/* 6. Ornate Cartouche Plaque with "BANQUET" & Star Cutouts */}
      <group name="banquet_plaque_group" position={[0, banquetY, 0]}>
        {/* Outer beveled gold plaque frame */}
        <mesh
          name="banquet_plaque_rim"
          geometry={geometries.plaqueOuter}
          material={materials.royalGold}
          position={[0, 0, -0.02]}
        />
        {/* Dark antique-bronze inlay visible inside the diamond star cutouts */}
        <mesh
          name="banquet_plaque_dark_inlay"
          geometry={geometries.plaqueDarkCore}
          material={materials.antiqueBronze}
          position={[0, 0, 0.015]}
          scale={[0.96, 0.78, 1]}
        />
        {/* Brushed gold inner plaque face with star cutouts */}
        <mesh
          name="banquet_plaque_face"
          geometry={geometries.plaqueFace}
          material={materials.recessedGold}
          position={[0, 0, 0.095]}
        />

        {/* Crisp dark bronze 3D letters: B A N Q U E T */}
        <group position={[0, 0, 0.135]}>
          <mesh
            name="banquet_B"
            geometry={geometries.geomBanB}
            material={materials.antiqueBronze}
            position={[-2.18, 0, 0]}
            scale={[0.41, banquetLetterScale, 1]}
          />
          <mesh
            name="banquet_A"
            geometry={geometries.geomBanA}
            material={materials.antiqueBronze}
            position={[-1.44, 0, 0]}
            scale={[0.41, banquetLetterScale, 1]}
          />
          <mesh
            name="banquet_N"
            geometry={geometries.geomBanN}
            material={materials.antiqueBronze}
            position={[-0.68, 0, 0]}
            scale={[0.41, banquetLetterScale, 1]}
          />
          <mesh
            name="banquet_Q"
            geometry={geometries.geomBanQ}
            material={materials.antiqueBronze}
            position={[0.09, 0, 0]}
            scale={[0.41, banquetLetterScale, 1]}
          />
          <mesh
            name="banquet_U"
            geometry={geometries.geomBanU}
            material={materials.antiqueBronze}
            position={[0.87, 0, 0]}
            scale={[0.41, banquetLetterScale, 1]}
          />
          <mesh
            name="banquet_E"
            geometry={geometries.geomBanE}
            material={materials.antiqueBronze}
            position={[1.61, 0, 0]}
            scale={[0.41, banquetLetterScale, 1]}
          />
          <mesh
            name="banquet_T"
            geometry={geometries.geomBanT}
            material={materials.antiqueBronze}
            position={[2.3, 0, 0]}
            scale={[0.41, banquetLetterScale, 1]}
          />
        </group>
      </group>

      {/* 7. Bottom Baroque Scrollwork, Central Fleur-de-Lis & Long Side Spears */}
      <group name="bottom_ornament_group" position={[0, scrollY, 0]}>
        <mesh
          name="fleur_scrollwork"
          geometry={geometries.scrollwork}
          material={materials.brightBevelGold}
        />
        <mesh
          name="bottom_spear_left"
          geometry={geometries.bottomSpear}
          material={materials.royalGold}
          position={[-3.92, 0.08, 0]}
          rotation={[0, 0, Math.PI]}
        />
        <mesh
          name="bottom_spear_right"
          geometry={geometries.bottomSpear}
          material={materials.royalGold}
          position={[3.92, 0.08, 0]}
        />
      </group>
    </group>
  );
}

export default Model128ec132;
