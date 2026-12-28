'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface ArcticRippleFieldProps {
  isRtl?: boolean;
}

const SURFACE_SELECTOR = '.hero, .page-hero, .mobile-showcase-section, .cta-band';
const STEP_MS = 1000 / 60;
const DAMPING = 0.985;
const CLAMP_LIMIT = 512;

interface SurfaceSim {
  host: HTMLElement;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  cols: number;
  rows: number;
  prev: Float32Array;
  curr: Float32Array;
  imageData: ImageData;
  visible: boolean;
  lastDropAt: number;
  lastPointerGx: number | null;
  lastPointerGy: number | null;
}

function clampGrid(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function createSurfaceSim(host: HTMLElement, isMobile: boolean, staggerIndex: number): SurfaceSim | null {
  const rect = host.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return null;

  const cellSize = isMobile ? 8 : 6;
  const cols = clampGrid(Math.round(rect.width / cellSize), 96, 220);
  const rows = clampGrid(Math.round(rect.height / cellSize), 56, 130);

  const canvas = document.createElement('canvas');
  canvas.className = 'arctic-ripple-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.width = cols;
  canvas.height = rows;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return null;

  host.insertBefore(canvas, host.firstChild);

  return {
    host,
    canvas,
    ctx,
    cols,
    rows,
    prev: new Float32Array(cols * rows),
    curr: new Float32Array(cols * rows),
    imageData: ctx.createImageData(cols, rows),
    visible: true,
    lastDropAt: performance.now() - staggerIndex * 850,
    lastPointerGx: null,
    lastPointerGy: null,
  };
}

function resizeSurfaceSim(sim: SurfaceSim, isMobile: boolean): void {
  const rect = sim.host.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return;

  const cellSize = isMobile ? 8 : 6;
  const nextCols = clampGrid(Math.round(rect.width / cellSize), 96, 220);
  const nextRows = clampGrid(Math.round(rect.height / cellSize), 56, 130);
  if (nextCols === sim.cols && nextRows === sim.rows) return;

  sim.cols = nextCols;
  sim.rows = nextRows;
  sim.canvas.width = nextCols;
  sim.canvas.height = nextRows;
  sim.prev = new Float32Array(nextCols * nextRows);
  sim.curr = new Float32Array(nextCols * nextRows);
  sim.imageData = sim.ctx.createImageData(nextCols, nextRows);
}

function disturb(
  sim: SurfaceSim,
  gx: number,
  gy: number,
  radius: number,
  strength: number
): void {
  const { cols, rows, curr } = sim;
  const minX = Math.max(1, Math.floor(gx - radius));
  const maxX = Math.min(cols - 2, Math.ceil(gx + radius));
  const minY = Math.max(1, Math.floor(gy - radius));
  const maxY = Math.min(rows - 2, Math.ceil(gy + radius));
  const r2 = radius * radius;

  for (let y = minY; y <= maxY; y++) {
    const dy = y - gy;
    const rowOffset = y * cols;
    for (let x = minX; x <= maxX; x++) {
      const dx = x - gx;
      const dist2 = dx * dx + dy * dy;
      if (dist2 >= r2) continue;
      // Smooth raised-cosine bell impulse prevents boxy grid ringing
      const norm = Math.sqrt(dist2) / radius;
      const bell = 0.5 * (1 + Math.cos(Math.PI * norm));
      const idx = rowOffset + x;
      const nextVal = curr[idx] + strength * bell;
      curr[idx] = Math.max(-CLAMP_LIMIT, Math.min(CLAMP_LIMIT, nextVal));
    }
  }
}

function stepWave(sim: SurfaceSim): void {
  const { cols, rows, prev, curr } = sim;

  for (let y = 1; y < rows - 1; y++) {
    const row = y * cols;
    const up = row - cols;
    const down = row + cols;
    for (let x = 1; x < cols - 1; x++) {
      const i = row + x;
      let next =
        (curr[i - 1] + curr[i + 1] + curr[up + x] + curr[down + x]) * 0.5 -
        prev[i];
      next *= DAMPING;
      if (next > CLAMP_LIMIT) next = CLAMP_LIMIT;
      else if (next < -CLAMP_LIMIT) next = -CLAMP_LIMIT;
      prev[i] = next;
    }
  }

  sim.prev = curr;
  sim.curr = prev;
}

function renderWave(sim: SurfaceSim): void {
  const { cols, rows, curr, imageData, ctx } = sim;
  const data = imageData.data;

  // Clear outer 1px border so edges never linger
  for (let x = 0; x < cols; x++) {
    const top = x * 4;
    const bot = ((rows - 1) * cols + x) * 4;
    data[top + 3] = 0;
    data[bot + 3] = 0;
  }

  for (let y = 1; y < rows - 1; y++) {
    const row = y * cols;
    data[row * 4 + 3] = 0;
    data[(row + cols - 1) * 4 + 3] = 0;

    for (let x = 1; x < cols - 1; x++) {
      const i = row + x;
      const p = i * 4;
      const dx = curr[i - 1] - curr[i + 1];
      const dy = curr[i - cols] - curr[i + cols];
      const energy = Math.abs(dx) + Math.abs(dy);

      if (energy < 0.08) {
        data[p + 3] = 0;
        continue;
      }

      // Directional key light from top-left (-0.6, -0.75)
      const light = -(dx * 0.6 + dy * 0.75);

      if (light >= 0) {
        // Illuminated wave crest: #0284C7 -> #38BDF8 -> #BAE6FD -> #F0F9FF glint
        const norm = Math.min(1, light / 48);
        const r =
          norm < 0.45
            ? 2 + (56 - 2) * (norm / 0.45)
            : norm < 0.8
              ? 56 + (186 - 56) * ((norm - 0.45) / 0.35)
              : 186 + (240 - 186) * ((norm - 0.8) / 0.2);
        const g =
          norm < 0.45
            ? 132 + (189 - 132) * (norm / 0.45)
            : norm < 0.8
              ? 189 + (230 - 189) * ((norm - 0.45) / 0.35)
              : 230 + (249 - 230) * ((norm - 0.8) / 0.2);
        const b =
          norm < 0.45
            ? 199 + (248 - 199) * (norm / 0.45)
            : norm < 0.8
              ? 248 + (253 - 248) * ((norm - 0.45) / 0.35)
              : 253 + (255 - 253) * ((norm - 0.8) / 0.2);

        data[p] = r;
        data[p + 1] = g;
        data[p + 2] = b;
        data[p + 3] = Math.min(185, Math.round(norm * 190 + energy * 0.55));
      } else {
        // Shadowed wave trough: deep Midnight Navy #040E1D
        const shadow = Math.min(1, -light / 52);
        data[p] = 4;
        data[p + 1] = 14;
        data[p + 2] = 29;
        data[p + 3] = Math.min(110, Math.round(shadow * 115));
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

export default function ArcticRippleField({ isRtl = false }: ArcticRippleFieldProps) {
  const pathname = usePathname();

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const isMobile = window.innerWidth < 768;
    const hosts = Array.from(document.querySelectorAll<HTMLElement>(SURFACE_SELECTOR));
    if (hosts.length === 0) return;

    const sims: SurfaceSim[] = [];
    const simByHost = new Map<Element, SurfaceSim>();
    const timeouts: number[] = [];

    hosts.forEach((host, index) => {
      const sim = createSurfaceSim(host, isMobile, index);
      if (!sim) return;
      sims.push(sim);
      simByHost.set(host, sim);

      if (
        host.classList.contains('hero') ||
        host.classList.contains('page-hero') ||
        host.classList.contains('mobile-showcase-section')
      ) {
        const dropXRatio = isRtl ? 0.26 : 0.74;
        disturb(sim, sim.cols * dropXRatio, sim.rows * 0.46, 5.4, 78);

        const secondDropTimer = window.setTimeout(() => {
          const secondXRatio = isRtl ? 0.68 : 0.32;
          disturb(sim, sim.cols * secondXRatio, sim.rows * 0.62, 4.4, 54);
        }, 650);
        timeouts.push(secondDropTimer);
      }
    });

    if (sims.length === 0) return;

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const sim = simByHost.get(entry.target);
          if (sim) {
            sim.visible = entry.isIntersecting;
          }
        }
      },
      { threshold: 0.02 }
    );

    const resizeObserver = new ResizeObserver((entries) => {
      const mobileNow = window.innerWidth < 768;
      for (const entry of entries) {
        const sim = simByHost.get(entry.target);
        if (sim) {
          resizeSurfaceSim(sim, mobileNow);
        }
      }
    });

    for (const sim of sims) {
      intersectionObserver.observe(sim.host);
      resizeObserver.observe(sim.host);
    }

    const toGridCoords = (sim: SurfaceSim, clientX: number, clientY: number) => {
      const rect = sim.host.getBoundingClientRect();
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom ||
        rect.width <= 0 ||
        rect.height <= 0
      ) {
        return null;
      }
      const gx = ((clientX - rect.left) / rect.width) * (sim.cols - 2) + 1;
      const gy = ((clientY - rect.top) / rect.height) * (sim.rows - 2) + 1;
      return { gx, gy };
    };

    const onPointerMove = (e: PointerEvent) => {
      for (const sim of sims) {
        if (!sim.visible) continue;
        const pos = toGridCoords(sim, e.clientX, e.clientY);
        if (!pos) {
          sim.lastPointerGx = null;
          sim.lastPointerGy = null;
          continue;
        }

        if (sim.lastPointerGx !== null && sim.lastPointerGy !== null) {
          const dx = pos.gx - sim.lastPointerGx;
          const dy = pos.gy - sim.lastPointerGy;
          const dist = Math.hypot(dx, dy);
          const steps = Math.min(6, Math.max(1, Math.ceil(dist / 2.2)));
          const perStepStrength = 18 / steps;
          for (let s = 1; s <= steps; s++) {
            const t = s / steps;
            disturb(
              sim,
              sim.lastPointerGx + dx * t,
              sim.lastPointerGy + dy * t,
              3.0,
              perStepStrength
            );
          }
        } else {
          disturb(sim, pos.gx, pos.gy, 3.0, 18);
        }

        sim.lastPointerGx = pos.gx;
        sim.lastPointerGy = pos.gy;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      for (const sim of sims) {
        if (!sim.visible) continue;
        const pos = toGridCoords(sim, e.clientX, e.clientY);
        if (!pos) continue;
        disturb(sim, pos.gx, pos.gy, 5.5, 82);
        sim.lastPointerGx = pos.gx;
        sim.lastPointerGy = pos.gy;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    let rafId = 0;
    let isHidden = document.hidden;
    let lastTime = performance.now();
    let accumulator = 0;

    const tick = (now: number) => {
      if (isHidden) return;
      rafId = window.requestAnimationFrame(tick);

      const dt = Math.min(64, Math.max(0, now - lastTime));
      lastTime = now;
      accumulator += dt;

      let steps = 0;
      while (accumulator >= STEP_MS && steps < 2) {
        for (const sim of sims) {
          if (!sim.visible) continue;
          if (now - sim.lastDropAt >= 2600) {
            sim.lastDropAt = now;
            const gx = sim.cols * (0.14 + Math.random() * 0.72);
            const gy = sim.rows * (0.18 + Math.random() * 0.64);
            disturb(sim, gx, gy, 4.6, 48);
          }
          stepWave(sim);
        }
        accumulator -= STEP_MS;
        steps++;
      }

      if (steps > 0) {
        for (const sim of sims) {
          if (sim.visible) {
            renderWave(sim);
          }
        }
      }
    };

    const onVisibilityChange = () => {
      isHidden = document.hidden;
      if (!isHidden) {
        lastTime = performance.now();
        accumulator = 0;
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.cancelAnimationFrame(rafId);
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      for (const id of timeouts) {
        window.clearTimeout(id);
      }
      for (const sim of sims) {
        if (sim.canvas.parentNode === sim.host) {
          sim.host.removeChild(sim.canvas);
        }
      }
    };
  }, [pathname, isRtl]);

  return null;
}
