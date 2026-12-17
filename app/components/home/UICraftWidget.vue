<template>
  <aside
    data-craft-widget
    class="overflow-hidden rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#121215] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
    style="border-top:1px solid rgba(255,255,255,0.16)"
    aria-label="Interactive UI craft widget"
  >
    <div class="flex items-center justify-between border-b border-[rgba(255,255,255,0.08)] px-4 py-3">
      <div class="flex items-center gap-2">
        <span class="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span class="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>
      <p class="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#8a8a92]">interaction demo</p>
      <span class="font-mono text-[0.6rem] text-[var(--accent)]">live</span>
    </div>

    <div class="grid grid-cols-3 border-b border-[rgba(255,255,255,0.08)]" role="tablist" aria-label="Micro-demo">
      <button
        v-for="m in modes"
        :key="m.id"
        role="tab"
        :aria-selected="mode === m.id"
        class="px-2 py-2.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] transition"
        :class="mode === m.id ? 'bg-[rgba(255,255,255,0.06)] text-white' : 'text-[#8a8a92] hover:text-white'"
        @click="mode = m.id"
      >{{ m.label }}</button>
    </div>

    <!-- Springs -->
    <div v-if="mode === 'springs'" class="p-4">
      <div class="relative flex h-28 items-end justify-center border-b border-[rgba(255,255,255,0.12)] pb-2">
        <div
          class="h-11 w-11 cursor-grab rounded-lg border border-[rgba(255,255,255,0.14)] bg-[var(--accent)] shadow-lg transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] active:cursor-grabbing"
          :style="{
            transform: `translateY(${ballY}px) scale(${pressed ? 0.92 : 1}) rotate(${pressed ? -4 : 0}deg)`,
          }"
          @pointerdown="poke"
          @mouseenter="poked = true"
          @mouseleave="poked = false"
          aria-label="Spring ball — click to poke"
          role="button"
          tabindex="0"
          @keydown.enter.prevent="poke"
        />
        <span class="absolute right-0 top-0 font-mono text-[0.6rem] text-[#6e6e76]">y: {{ Math.round(ballY) }}px</span>
      </div>
      <div class="mt-4 space-y-3">
        <label class="flex items-center justify-between gap-3 font-mono text-[0.68rem] text-[#a7a7ae]">
          <span>bounce</span>
          <input v-model.number="stiffness" type="range" min="18" max="120" class="min-w-0 flex-1 accent-[#e5484d]" aria-label="Bounce" />
          <span class="w-8 text-right text-white">{{ stiffness }}</span>
        </label>
        <label class="flex items-center justify-between gap-3 font-mono text-[0.68rem] text-[#a7a7ae]">
          <span>settle</span>
          <input v-model.number="damping" type="range" min="2" max="16" class="min-w-0 flex-1 accent-[#e5484d]" aria-label="Settle" />
          <span class="w-8 text-right text-white">{{ damping }}</span>
        </label>
        <p class="font-mono text-[0.62rem] leading-relaxed text-[#6e6e76]">Click the tile. Same motion model as the rest of the site — it settles, it never snaps.</p>
      </div>
    </div>

    <!-- States -->
    <div v-else-if="mode === 'states'" class="p-4">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="s in demoStates"
          :key="s"
          class="rounded-full border px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.08em] transition"
          :class="demoState === s ? 'border-[var(--accent)] bg-[var(--accent)] text-white' : 'border-[rgba(255,255,255,0.14)] text-[#a7a7ae] hover:border-white/40 hover:text-white'"
          @click="demoState = s"
        >{{ s }}</button>
      </div>
      <div class="mt-4 rounded-lg border border-[rgba(255,255,255,0.1)] bg-[#17171b] p-4">
        <p class="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[#6e6e76]">state · {{ demoState }}</p>
        <p class="mt-2 text-[0.88rem] leading-relaxed text-[#d6d6db]">{{ stateCopy[demoState] }}</p>
        <div class="mt-3">
          <span
            v-if="demoState !== 'error'"
            class="inline-flex items-center gap-2 rounded-md border px-3 py-2 font-mono text-[0.72rem] transition"
            :class="demoState === 'loading'
              ? 'animate-pulse border-[rgba(255,255,255,0.14)] text-[#8a8a92]'
              : demoState === 'disabled'
                ? 'cursor-not-allowed border-[rgba(255,255,255,0.08)] text-[#55555c] opacity-60'
                : 'border-[var(--accent)] text-[var(--accent)]'"
          >{{ demoState === 'loading' ? 'saving…' : demoState === 'disabled' ? 'save changes (disabled)' : 'save changes' }}</span>
          <span v-else class="inline-flex items-center gap-2 rounded-md border border-[var(--accent)] bg-[rgba(229,72,77,0.12)] px-3 py-2 font-mono text-[0.72rem] text-[#ff8589]">⚠ request failed — retry enabled</span>
        </div>
      </div>
      <p class="mt-3 font-mono text-[0.62rem] leading-relaxed text-[#6e6e76]">Every state is designed, not defaulted — including the failure.</p>
    </div>

    <!-- Telemetry -->
    <div v-else class="p-4">
      <p class="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[#8a8a92]">hero telemetry · live parameters</p>
      <div class="mt-3 grid grid-cols-2 gap-2">
        <label class="rounded-lg border border-[rgba(255,255,255,0.1)] bg-[#17171b] p-3">
          <span class="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[#6e6e76]">grid density</span>
          <input v-model.number="telemetryStep" type="range" min="18" max="48" step="2" class="mt-2 w-full accent-[#e5484d]" aria-label="Grid density" />
          <span class="font-mono text-[0.72rem] text-white">{{ telemetryStep }}px</span>
        </label>
        <label class="rounded-lg border border-[rgba(255,255,255,0.1)] bg-[#17171b] p-3">
          <span class="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[#6e6e76]">cursor reach</span>
          <input v-model.number="telemetryRadius" type="range" min="90" max="280" step="10" class="mt-2 w-full accent-[#e5484d]" aria-label="Cursor reach" />
          <span class="font-mono text-[0.72rem] text-white">{{ telemetryRadius }}px</span>
        </label>
      </div>
      <p class="mt-3 font-mono text-[0.62rem] leading-relaxed text-[#6e6e76]">Move your cursor over the hero — the grid behind this card follows these settings.</p>
      <div class="mt-3 flex items-center gap-2 font-mono text-[0.65rem] text-[#8a8a92]">
        <span class="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
        <span>canvas · spring physics · damped settle</span>
      </div>
    </div>

    <div class="border-t border-[rgba(255,255,255,0.08)] px-4 py-2.5">
      <p class="font-mono text-[0.6rem] text-[#55555c]">no animation library · respects reduced-motion</p>
    </div>
  </aside>
</template>

<script setup lang="ts">
type Mode = "springs" | "states" | "telemetry";
type DemoState = "idle" | "loading" | "disabled" | "error";

const modes: { id: Mode; label: string }[] = [
  { id: "springs", label: "springs" },
  { id: "states", label: "states" },
  { id: "telemetry", label: "telemetry" },
];
const mode = ref<Mode>("springs");

const stiffness = ref(64);
const damping = ref(7);
const telemetryStep = ref(26);
const telemetryRadius = ref(170);

watchEffect(() => {
  if (!import.meta.client) return;
  document.documentElement.dataset.telemetryStep = String(telemetryStep.value);
  document.documentElement.dataset.telemetryRadius = String(telemetryRadius.value);
  document.documentElement.dataset.springStiffness = String(stiffness.value);
  document.documentElement.dataset.springDamping = String(damping.value);
});

const demoStates: DemoState[] = ["idle", "loading", "disabled", "error"];
const demoState = ref<DemoState>("idle");
const stateCopy: Record<DemoState, string> = {
  idle: "Ready. The happy path is boring on purpose — the craft is in the edges.",
  loading: "In-flight. Skeleton + aria-busy, never a spinner covering the whole page.",
  disabled: "Disabled with a reason. Keyboard-focusable where it matters, announced where it doesn't.",
  error: "Failure is a designed state: message, retry, and the requestId to trace it.",
};

const ballY = ref(0);
const pressed = ref(false);
let raf = 0;
let vy = 0;
let lastT = 0;
let pendingPoke = false;
let userTouched = false;
let autoPoke = 0;
let io: IntersectionObserver | undefined;

const loop = (t: number) => {
  const dt = Math.min((t - lastT) / 1000, 0.05) || 0.016;
  lastT = t;
  if (pendingPoke) { vy -= 420 * (stiffness.value / 64); pendingPoke = false; }
  const F = -stiffness.value * ballY.value - damping.value * vy;
  vy += F * dt;
  ballY.value += vy * dt;
  if (Math.abs(ballY.value) < 0.4 && Math.abs(vy) < 4) { ballY.value = 0; vy = 0; raf = 0; return; }
  raf = requestAnimationFrame(loop);
};

const start = () => {
  if (raf) return;
  lastT = performance.now();
  raf = requestAnimationFrame(loop);
};

const poke = () => {
  userTouched = true;
  pressed.value = true;
  pendingPoke = true;
  start();
  setTimeout(() => { pressed.value = false; }, 120);
};

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // Drop in on load so the card is visibly alive on refresh, not a static screenshot.
  ballY.value = -64;
  start();
  // Keep it breathing until the visitor takes over.
  io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !userTouched && !autoPoke) {
      autoPoke = window.setInterval(() => { if (!userTouched) poke(); }, 4200);
    } else if (!entry.isIntersecting && autoPoke) {
      clearInterval(autoPoke);
      autoPoke = 0;
    }
  }, { threshold: 0.35 });
  const el = document.querySelector("[data-craft-widget]");
  if (el) io.observe(el);
});

onUnmounted(() => {
  cancelAnimationFrame(raf);
  raf = 0;
  if (autoPoke) clearInterval(autoPoke);
  io?.disconnect();
});
</script>