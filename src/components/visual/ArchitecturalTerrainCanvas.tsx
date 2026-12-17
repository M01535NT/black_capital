"use client";

import { useEffect, useRef } from "react";
import { ensureGsapRegistered } from "@/lib/gsap-register";

interface ArchitecturalTerrainCanvasProps {
  onFallback: () => void;
}

const VERTEX_SHADER = `
  attribute vec3 aPosition;
  uniform mat4 uProjection;
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;
  varying float vElevation;
  varying float vDepth;

  void main() {
    float x = aPosition.x;
    float z = aPosition.z;
    float waveA = sin(x * 0.42 + uTime * 0.45) * cos(z * 0.36 - uTime * 0.3);
    float waveB = sin((x - z) * 0.25 + uScroll * 2.2) * 0.55;
    float elev = (waveA * 0.65 + waveB) * 0.52;

    // Cámara inclinada sobre terreno topográfico
    float pitch = 0.52 + uPointer.y * 0.08 + uScroll * 0.14;
    float yaw = uPointer.x * 0.12;

    float cy = cos(yaw);
    float sy = sin(yaw);
    float rx = x * cy - z * sy;
    float rz = x * sy + z * cy;

    float cp = cos(pitch);
    float sp = sin(pitch);
    float py = elev - 2.15;
    float pz = rz - 7.8;

    float fy = py * cp - pz * sp;
    float fz = py * sp + pz * cp - 4.2;

    vElevation = elev;
    vDepth = clamp((-fz - 4.0) / 14.0, 0.0, 1.0);
    gl_Position = uProjection * vec4(rx, fy, fz, 1.0);
    gl_PointSize = 2.6;
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec3 uColorBase;
  uniform vec3 uColorAccent;
  uniform float uAccentMix;
  varying float vElevation;
  varying float vDepth;

  void main() {
    float crest = smoothstep(0.18, 0.72, vElevation);
    vec3 color = mix(uColorBase, uColorAccent, crest * uAccentMix);
    float alpha = (1.0 - vDepth * 0.85) * mix(0.28, 0.82, crest);
    gl_FragColor = vec4(color, alpha);
  }
`;

function buildPerspectiveMatrix(fovRad: number, aspect: number, near: number, far: number) {
  const f = 1.0 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0,
  ]);
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Escena 3D arquitectónica topográfica en WebGL nativo (shaders GLSL):
 * - Retícula wireframe neutra Polar (#2A2A2A) con crestas doradas (#F0B90B).
 * - Reacción suavizada al puntero + progreso de scroll vía GSAP ScrollTrigger.
 * - Pausa automática fuera de pantalla o con pestaña oculta; DPR <= 1.5; cleanup completo.
 */
export function ArchitecturalTerrainCanvas({ onFallback }: ArchitecturalTerrainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      depth: false,
      powerPreference: "low-power",
    });

    if (!gl) {
      queueMicrotask(onFallback);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = vs && fs ? gl.createProgram() : null;
    if (!vs || !fs || !program) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      queueMicrotask(onFallback);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      queueMicrotask(onFallback);
      return;
    }

    // Generar malla 42 x 22
    const cols = 42;
    const rows = 22;
    const vertices: number[] = [];
    const lineIndices: number[] = [];

    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        const x = (c / cols - 0.5) * 22;
        const z = (r / rows - 0.5) * 14;
        vertices.push(x, 0, z);
      }
    }

    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        const i = r * (cols + 1) + c;
        if (c < cols) lineIndices.push(i, i + 1);
        if (r < rows) lineIndices.push(i, i + (cols + 1));
      }
    }

    const vertexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(lineIndices), gl.STATIC_DRAW);

    const aPosition = gl.getAttribLocation(program, "aPosition");
    const uProjection = gl.getUniformLocation(program, "uProjection");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uScroll = gl.getUniformLocation(program, "uScroll");
    const uPointer = gl.getUniformLocation(program, "uPointer");
    const uColorBase = gl.getUniformLocation(program, "uColorBase");
    const uColorAccent = gl.getUniformLocation(program, "uColorAccent");
    const uAccentMix = gl.getUniformLocation(program, "uAccentMix");

    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    let width = 1;
    let height = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // Puntero suavizado + progreso de scroll vía GSAP ScrollTrigger
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let scrollProgress = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", onPointerMove, { passive: true });

    const { ScrollTrigger } = ensureGsapRegistered();
    const scrollTrigger = ScrollTrigger.create({
      trigger: parent ?? canvas,
      start: "top bottom",
      end: "bottom top",
      onUpdate(self) {
        scrollProgress = self.progress;
      },
    });

    let rafId = 0;
    let isVisible = true;
    let isLost = false;
    const startMs = performance.now();

    const renderFrame = (now: number) => {
      if (!isVisible || document.hidden || isLost) {
        rafId = 0;
        return;
      }

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.06;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.06;

      const t = (now - startMs) * 0.001;
      const projection = buildPerspectiveMatrix(Math.PI / 3.4, width / Math.max(1, height), 0.1, 60);

      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      if (aPosition >= 0) {
        gl.enableVertexAttribArray(aPosition);
        gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);
      }

      gl.uniformMatrix4fv(uProjection, false, projection);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uScroll, scrollProgress);
      gl.uniform2f(uPointer, currentPointer.x, currentPointer.y);

      // Malla wireframe grafito neutro Polar (#2B2B2B -> #F0B90B en crestas)
      gl.uniform3f(uColorBase, 0.25, 0.25, 0.25);
      gl.uniform3f(uColorAccent, 0.94, 0.725, 0.043);
      gl.uniform1f(uAccentMix, 0.74);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
      gl.drawElements(gl.LINES, lineIndices.length, gl.UNSIGNED_SHORT, 0);

      // Puntos nodales dorados en vértices
      gl.uniform3f(uColorBase, 0.48, 0.48, 0.48);
      gl.uniform1f(uAccentMix, 1.0);
      gl.drawArrays(gl.POINTS, 0, vertices.length / 3);

      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden && !isLost) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) startLoop();
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      isLost = true;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      onFallback();
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      scrollTrigger.kill();
      parent?.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      gl.deleteBuffer(vertexBuffer);
      gl.deleteBuffer(indexBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [onFallback]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-webgl-terrain="active"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
    />
  );
}
