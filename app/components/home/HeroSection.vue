<template>
  <section id="top" ref="heroRef" class="relative flex min-h-[92svh] items-center overflow-hidden">
    <HomeTelemetryCanvas />

    <div class="wrap relative z-2 grid w-full grid-cols-1 items-center gap-10 pt-20 pb-16 lg:grid-cols-[55%_45%] lg:gap-8">
      <div>
        <p class="mb-6 font-mono text-[0.8rem] uppercase tracking-[0.14em] text-[var(--ink-faint)]">
          <span class="text-[var(--accent)]">[</span> drcodes.dev <span class="text-[var(--accent)]">]</span>
          <span class="mx-2">/</span> frontend engineering showcase
        </p>

        <h1 class="mb-6 font-[Space_Grotesk] text-[clamp(2.8rem,8vw,5.4rem)] font-bold leading-none tracking-[-0.03em] text-[var(--ink)]">
          Samson O.<br />Ikuomenisan<span class="text-[var(--accent)]">.</span>
        </h1>

        <p class="mb-9 max-w-[34rem] text-[1.1rem] leading-relaxed text-[var(--ink-muted)]">
          Senior full-stack &amp; AI systems engineer. I ship production LLM
          platforms, event-driven fintech backends and the infrastructure they
          run on — containers, IaC, evals in CI. Founder of
          <a href="https://www.verixinnovations.com" target="_blank" rel="noopener" class="text-[var(--accent)] hover:underline">Verix Innovations</a>.
        </p>

        <dl class="mb-10 flex w-fit max-w-full flex-wrap border border-[var(--hairline)]">
          <div
            v-for="(s, i) in specs"
            :key="s.label"
            class="flex flex-col gap-[0.15rem] px-5 py-3"
            :class="i < specs.length - 1 ? 'border-r border-[var(--hairline)]' : ''"
          >
            <dt class="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-[var(--ink-faint)]">{{ s.label }}</dt>
            <dd class="m-0 font-[Space_Grotesk] text-[0.98rem] font-semibold">{{ s.value }}</dd>
          </div>
        </dl>

        <div class="flex flex-wrap gap-3">
          <a :href="resumeUrl" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded-[3px] border border-[var(--ink)] bg-[var(--ink)] px-6 py-3 text-[0.95rem] font-medium text-[var(--bg)] transition-all duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-px hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white active:scale-[0.98]">
            View résumé <span class="font-mono text-[0.82rem]">↗</span>
          </a>
          <a href="#work" class="inline-flex items-center gap-2 rounded-[3px] border border-[var(--hairline)] px-6 py-3 text-[0.95rem] font-medium text-[var(--ink)] transition-all duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-px hover:border-[var(--ink)] active:scale-[0.98]">
            Selected work <span class="font-mono text-[0.82rem]">↓</span>
          </a>
        </div>

        <p class="mt-8 flex flex-wrap items-center gap-1 font-mono text-[0.74rem] tracking-[0.04em] text-[var(--ink-faint)]">
          Lagos, NG · UTC+1 · <span ref="clockRef" class="text-[var(--ink-muted)] tabular-nums">--:--:--</span> local · replies &lt; 24h
          <button class="ml-2 cursor-pointer rounded-[3px] border border-dashed border-[var(--hairline)] bg-transparent px-2 py-1 text-[0.7rem] text-[var(--ink-faint)] transition-all duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95" @click="toggleXray" title="Toggle X-Ray mode">⌘I x-ray</button>
        </p>
      </div>

      <HomeUICraftWidget class="w-full max-w-[26rem] justify-self-end max-lg:mx-auto" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { resumeUrl } from "~/data/portfolio";

const specs = [
  { label: "EXP", value: "6+ years" },
  { label: "DOMAINS", value: "AI · Fintech · Infra" },
  { label: "CORE", value: "TS · Postgres · Redis" },
  { label: "STATUS", value: "Open to roles" },
];

const { toggle: toggleXray } = useXray();

const clockRef = ref<HTMLElement>();
let timer: ReturnType<typeof setInterval> | undefined;
const tick = () => {
  if (!clockRef.value) return;
  clockRef.value.textContent = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit", minute: "2-digit", second: "2-digit",
    timeZone: "Africa/Lagos", hour12: false,
  }).format(new Date());
};

onMounted(() => { tick(); timer = setInterval(tick, 1000); });
onBeforeUnmount(() => { if (timer) clearInterval(timer); });
</script>