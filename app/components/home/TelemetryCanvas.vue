<template>
  <canvas ref="canvasRef" class="absolute inset-0 block pointer-events-none" aria-hidden="true" />
</template>

<script setup lang="ts">
/*
 * Hero telemetry: hairline spring-physics dot grid.
 * Dots displace with cursor velocity (inverse-square falloff),
 * settle via damped harmonic motion, loop halts when idle.
 * Text stays in DOM — canvas is purely decorative, behind content.
 */
const canvasRef = ref<HTMLCanvasElement>();

interface Dot { x: number; y: number; ox: number; oy: number; vx: number; vy: number; }

let raf = 0;
let running = false;
let cleanup: (() => void) | undefined;

onMounted(() => {
  const canvas = canvasRef.value;
  const host = canvas?.parentElement;
  if (!canvas || !host) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const readStep = () => Number(document.documentElement.dataset.telemetryStep) || 26;
const readRadius = () => Number(document.documentElement.dataset.telemetryRadius) || 170;
let STEP = readStep();
  let dots: Dot[] = [];
  let pointer = { x: -1e4, y: -1e4, vx: 0, vy: 0, active: false };
  let energy = 0;

  const readVars = () => {
    const cs = getComputedStyle(document.documentElement);
    return {
      base: cs.getPropertyValue("--ink").trim() || "#111113",
      accent: cs.getPropertyValue("--accent").trim() || "#E5484D",
    };
  };

  const build = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    dots = [];
    const cols = Math.ceil(w / STEP) + 1;
    const rows = Math.ceil(h / STEP) + 1;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = x * STEP + STEP / 2;
        const py = y * STEP + STEP / 2;
        dots.push({ x: px, y: py, ox: px, oy: py, vx: 0, vy: 0 });
      }
    }
  };

  const onMove = (e: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    if (pointer.active) {
      pointer.vx = nx - pointer.x;
      pointer.vy = ny - pointer.y;
    }
    pointer.x = nx;
    pointer.y = ny;
    pointer.active = true;
    energy = Math.min(1, energy + 0.2);
    if (reduced) { build(); draw(); return; }
    if (!running) { running = true; last = performance.now(); raf = requestAnimationFrame(loop); }
  };

  const onLeave = () => {
    pointer = { x: -1e4, y: -1e4, vx: 0, vy: 0, active: false };
    if (!running) { build(); draw(); return; }
    if (!running) { running = true; last = performance.now(); raf = requestAnimationFrame(loop); }
  };

  const step = (dt: number) => {
    let e = 0;
    const damp = Math.exp(-((Number(document.documentElement.dataset.springDamping) || 6)) * dt);
    for (const d of dots) {
      if (pointer.active) {
        const dx = d.x - pointer.x;
        const dy = d.y - pointer.y;
        const distSq = dx * dx + dy * dy;
        const R = readRadius();
          if (distSq < R * R) {
          const falloff = 1 / (1 + distSq / 2200);
          d.vx += pointer.vx * falloff * 9;
          d.vy += pointer.vy * falloff * 9;
        }
      }
      const spring = ((Number(document.documentElement.dataset.springStiffness) || 64) / 2 + 2) * dt;
      d.vx += (d.ox - d.x) * spring;
      d.vy += (d.oy - d.y) * spring;
      d.vx *= damp;
      d.vy *= damp;
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      e += Math.abs(d.vx) + Math.abs(d.vy) + Math.abs(d.x - d.ox) + Math.abs(d.y - d.oy);
    }
    return e;
  };

  const draw = () => {
    const { base, accent } = readVars();
    const w = host.clientWidth;
    const h = host.clientHeight;
    ctx.clearRect(0, 0, w, h);

    for (const d of dots) {
      const disp = Math.hypot(d.x - d.ox, d.y - d.oy);
      if (disp > 2) {
        ctx.fillStyle = accent;
        ctx.globalAlpha = Math.min(0.9, 0.25 + disp / 26);
      } else {
        ctx.fillStyle = base;
        ctx.globalAlpha = 0.45;
      }
      const r = 1 + Math.min(disp / 18, 1.2);
      ctx.beginPath();
      ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  let last = performance.now();
  const loop = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const e = step(dt);
    draw();
    if (e > 0.05 || energy > 0.5) {
      raf = requestAnimationFrame(loop);
    } else {
      running = false;
      energy = 0;
      for (const d of dots) { d.x = d.ox; d.y = d.oy; d.vx = 0; d.vy = 0; }
      draw();
    }
  };

  build();
  draw();

  // One ripple on load so the grid reads as alive on refresh, not a static texture.
  if (!reduced) {
    const w = host.clientWidth;
    const h = host.clientHeight;
    pointer = { x: w * 0.62, y: h * 0.42, vx: 0, vy: 0, active: true };
    for (const d of dots) {
      const dx = d.x - pointer.x;
      const dy = d.y - pointer.y;
      const dist = Math.hypot(dx, dy) || 1;
      const push = Math.max(0, 1 - dist / 260) * 26;
      d.vx += (dx / dist) * push;
      d.vy += (dy / dist) * push;
    }
    pointer.active = false;
    energy = 1;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }

  host.addEventListener("pointermove", onMove, { passive: true });
  host.addEventListener("pointerleave", onLeave, { passive: true });

  const onResize = () => { STEP = readStep(); build(); draw(); };
  const paramObserver = new MutationObserver(() => { STEP = readStep(); build(); draw(); energy = 0.6; if (!running && !reduced) { running = true; last = performance.now(); raf = requestAnimationFrame(loop); } });
  paramObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-telemetry-step", "data-telemetry-radius"] });
  const ro = new ResizeObserver(onResize);
  ro.observe(host);

  cleanup = () => {
    cancelAnimationFrame(raf);
    paramObserver.disconnect();
    ro.disconnect();
    host.removeEventListener("pointermove", onMove);
    host.removeEventListener("pointerleave", onLeave);
  };
});

onBeforeUnmount(() => cleanup?.());
</script>