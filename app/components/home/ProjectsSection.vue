<template>
  <section id="work" class="section wrap">
    <h2 class="section-title">
      <span class="mono no">03.</span> Selected work
      <span class="ml-1 font-mono text-[0.72rem] text-[var(--ink-faint)]">{{ projects.length }} systems</span>
    </h2>

    <!-- Flagship: wide interactive feature cards -->
    <div class="space-y-[1.1rem]">
      <article
        v-for="(p, pi) in flagships"
        :key="p.name"
        class="spotlight group relative overflow-hidden rounded-xl border border-[var(--surface-highlight)] bg-[var(--surface)] transition-all duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-[2px]"
        :style="{ '--mx': spot[pi]?.x + 'px', '--my': spot[pi]?.y + 'px', '--spot': spot[pi]?.on ? 1 : 0 }"
        data-xray-target
        @pointermove="onSpot($event, pi)"
        @pointerleave="spot[pi].on = false"
      >
        <div class="spot-glow pointer-events-none absolute inset-0 opacity-[var(--spot)] transition-opacity duration-300" />
        <div class="relative grid grid-cols-1 lg:grid-cols-[7fr_5fr]">
          <div class="p-6 sm:p-8">
            <div class="flex items-baseline gap-3">
              <span class="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[var(--accent)]">flagship · {{ p.category }}</span>
              <span class="ml-auto flex gap-3">
                <a v-if="p.github" :href="p.github" target="_blank" rel="noopener" class="font-mono text-[0.74rem] text-[var(--ink-muted)] transition hover:text-[var(--accent)]" aria-label="GitHub repository">gh</a>
                <a :href="p.website" target="_blank" rel="noopener" class="font-mono text-[0.74rem] text-[var(--ink)] transition hover:text-[var(--accent)]" aria-label="Live site">live ↗</a>
              </span>
            </div>
            <h3 class="mb-3 mt-4 font-[Space_Grotesk] text-[1.6rem] font-bold leading-tight">
              <a :href="p.website" target="_blank" rel="noopener" class="text-[var(--ink)] transition hover:text-[var(--accent)]">{{ p.name }}</a>
            </h3>
            <p class="mb-5 max-w-[36rem] text-[0.98rem] leading-relaxed text-[var(--ink-muted)]">{{ p.description }}</p>

            <dl class="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <div class="rounded-lg border border-[var(--hairline-soft)] bg-[var(--bg)] px-3 py-2.5">
                <dt class="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[var(--ink-faint)]">budget</dt>
                <dd class="mt-1 font-mono text-[0.72rem] leading-snug text-[var(--ink)]">{{ p.xray.budget }}</dd>
              </div>
              <div class="rounded-lg border border-[var(--hairline-soft)] bg-[var(--bg)] px-3 py-2.5">
                <dt class="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[var(--ink-faint)]">architecture</dt>
                <dd class="mt-1 font-mono text-[0.72rem] leading-snug text-[var(--ink-muted)]">{{ p.xray.architecture }}</dd>
              </div>
              <div class="rounded-lg border border-[var(--hairline-soft)] bg-[var(--bg)] px-3 py-2.5">
                <dt class="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[var(--ink-faint)]">trade-off</dt>
                <dd class="mt-1 font-mono text-[0.72rem] leading-snug text-[var(--ink-muted)]">{{ p.xray.tradeoff }}</dd>
              </div>
            </dl>

            <ul class="flex flex-wrap gap-2">
              <li v-for="t in p.tools" :key="t" class="rounded-full border border-[var(--hairline)] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--ink-muted)]">{{ t }}</li>
            </ul>
          </div>

          <div class="border-t border-[var(--hairline-soft)] bg-[var(--bg)] p-5 sm:p-6 lg:border-l lg:border-t-0">
            <div class="mb-3 flex items-center justify-between">
              <p class="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[var(--ink-faint)]">interactive preview</p>
              <div class="flex gap-1" role="tablist" :aria-label="p.name + ' preview state'">
                <button
                  v-for="tab in previewTabs"
                  :key="tab.id"
                  role="tab"
                  :aria-selected="preview[pi] === tab.id"
                  class="cursor-pointer rounded-md border px-2 py-1 font-mono text-[0.62rem] uppercase tracking-[0.06em] transition-all duration-200"
                  :class="preview[pi] === tab.id ? 'border-[var(--accent)] bg-[var(--accent)] text-white' : 'border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)] active:scale-95'"
                  @click="preview[pi] = tab.id"
                >{{ tab.label }}</button>
              </div>
            </div>
            <div class="min-h-[11rem] rounded-lg border border-[var(--hairline-soft)] bg-[var(--surface)] p-4">
              <template v-if="preview[pi] === 'flow'">
                <ol class="space-y-2">
                  <li v-for="(step, si) in flowSteps(p.name)" :key="si" class="flex items-baseline gap-2.5 font-mono text-[0.72rem]">
                    <span class="text-[var(--accent)]">{{ String(si + 1).padStart(2, "0") }}</span>
                    <span class="text-[var(--ink-muted)]">{{ step }}</span>
                  </li>
                </ol>
              </template>
              <template v-else-if="preview[pi] === 'metrics'">
                <dl class="space-y-2.5">
                  <div v-for="m in metricsFor(p.name)" :key="m.k" class="flex items-baseline justify-between gap-3 border-b border-[var(--hairline-soft)] pb-2 last:border-0">
                    <dt class="font-mono text-[0.65rem] uppercase tracking-[0.08em] text-[var(--ink-faint)]">{{ m.k }}</dt>
                    <dd class="font-mono text-[0.78rem] text-[var(--ink)]">{{ m.v }}</dd>
                  </div>
                </dl>
              </template>
              <template v-else>
                <pre class="overflow-x-auto font-mono text-[0.68rem] leading-relaxed text-[var(--ink-muted)]">{{ snippetFor(p.name) }}</pre>
              </template>
            </div>
            <p class="mt-3 font-mono text-[0.62rem] leading-relaxed text-[var(--ink-faint)]">Same three views on every flagship — how it works, what it did, and the code.</p>
          </div>
        </div>
      </article>
    </div>

    <!-- Remaining: balanced 3x2 compact grid (6 cards, zero orphans) -->
    <div class="mt-[1.1rem] grid grid-cols-1 gap-[1.1rem] sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="p in rest"
        :key="p.name"
        class="flex flex-col rounded-lg border border-[var(--hairline)] bg-[var(--surface)] p-5 transition-all duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-[3px] hover:border-[var(--ink-muted)] hover:shadow-[0_6px_20px_var(--shadow)]"
        data-xray-target
      >
        <div class="flex items-baseline gap-3">
          <span class="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[var(--ink-faint)]">{{ p.category }}</span>
          <span class="ml-auto flex gap-3">
            <a v-if="p.github" :href="p.github" target="_blank" rel="noopener" class="border-b border-transparent font-mono text-[0.74rem] text-[var(--ink-muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]" aria-label="GitHub repository">gh</a>
            <a :href="p.website" target="_blank" rel="noopener" class="border-b border-transparent font-mono text-[0.74rem] text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]" aria-label="Live site">live ↗</a>
          </span>
        </div>

        <h3 class="mb-2 mt-[0.9rem] font-[Space_Grotesk] text-[1.15rem] font-semibold">
          <a :href="p.website" target="_blank" rel="noopener" class="text-[var(--ink)] transition hover:text-[var(--accent)]">{{ p.name }}</a>
        </h3>
        <p class="mb-4 flex-1 text-[0.92rem] leading-relaxed text-[var(--ink-muted)]">{{ p.description }}</p>

        <ul class="flex flex-wrap gap-x-3 gap-y-1 list-none p-0">
          <li v-for="t in p.tools" :key="t" class="font-mono text-[0.72rem] text-[var(--ink-faint)]">{{ t }}</li>
        </ul>

        <div class="xray-note mt-[1.1rem] border-t border-dashed border-[color-mix(in_srgb,var(--accent)_50%,transparent)] pt-[0.9rem] font-mono text-[0.7rem] leading-relaxed">
          <span class="grid grid-cols-[4.6rem_1fr] gap-3 text-[var(--ink-muted)]">
            <span class="text-[0.62rem] uppercase tracking-[0.08em] text-[var(--accent)]">budget</span>{{ p.xray.budget }}
            <span class="text-[0.62rem] uppercase tracking-[0.08em] text-[var(--accent)]">arch</span>{{ p.xray.architecture }}
            <span class="text-[0.62rem] uppercase tracking-[0.08em] text-[var(--accent)]">trade-off</span>{{ p.xray.tradeoff }}
          </span>
        </div>
      </article>
    </div>

    <p class="mt-8 font-mono text-[0.8rem] text-[var(--ink-faint)]">
      More on <a href="https://github.com/Realgreat01" target="_blank" rel="noopener" class="text-[var(--accent)] hover:underline">GitHub ↗</a> — private work available on request.
    </p>
  </section>
</template>

<script setup lang="ts">
import { projects } from "~/data/portfolio";

const flagships = projects.slice(0, 3);
const rest = projects.slice(3);

type Tab = "flow" | "metrics" | "code";
const previewTabs: { id: Tab; label: string }[] = [
  { id: "flow", label: "how it works" },
  { id: "metrics", label: "results" },
  { id: "code", label: "code" },
];
const preview = ref<Tab[]>(flagships.map(() => "flow"));
const spot = ref(flagships.map(() => ({ x: 0, y: 0, on: false })));

const onSpot = (e: PointerEvent, i: number) => {
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
  spot.value[i] = { x: e.clientX - r.left, y: e.clientY - r.top, on: true };
};

const flowSteps = (name: string): string[] => ({
  EliteWholesalers: [
    "storefront hit → SSR catalogue, cache-aside reads (TTL jitter)",
    "checkout → Stripe webhook lands → HMAC verify → 202 fast",
    "worker chunks order events → outbox emits → CRM syncs (DLQ on fail)",
    "admin sees order + analytics; zero-downtime rolling deploy",
  ],
  Badge: [
    "candidate signs up → OIDC session, short-lived JWT + rotating refresh",
    "employer posts role → CI lints, tests, builds image on every PR",
    "blue-green rollout → expand-and-contract migration, lock_timeout guards",
    "metrics scrape → golden signals alert before users notice",
  ],
  QuickHire: [
    "seeker builds profile → cursor pagination, no OFFSET scans",
    "apply → Playwright E2E gates auth + apply flows in CI",
    "employer tracks pipeline → polling tuned to infra cost",
    "k6 spike baseline documented; p95 budgets per endpoint",
  ],
}[name] ?? []);

const metricsFor = (name: string) => ({
  EliteWholesalers: [
    { k: "budget", v: "~180 kB JS · LCP < 1.8s" },
    { k: "ingestion", v: "202 in <30ms, workers async" },
    { k: "deploys", v: "zero-downtime rolling" },
  ],
  Badge: [
    { k: "budget", v: "~210 kB JS · perf 94" },
    { k: "auth", v: "JWT + refresh rotation + reuse detection" },
    { k: "rollout", v: "blue-green, expand-and-contract" },
  ],
  QuickHire: [
    { k: "budget", v: "~165 kB JS · TTI < 2.5s (3G)" },
    { k: "pagination", v: "cursor/keyset — no OFFSET" },
    { k: "gates", v: "Playwright E2E on auth + apply" },
  ],
}[name] ?? []);

const snippetFor = (name: string): string => ({
  EliteWholesalers: `// webhook ingestion — verify, persist, return fast
const ok = verifyHmac(req.body, sig, secret);
if (!ok) return res.status(401).end();
await db.outbox.insert(payload); // transactional
res.status(202).end();            // worker emits event`,
  Badge: `// expand-and-contract migration
await sql\`ALTER TABLE jobs
  ADD COLUMN IF NOT EXISTS status_v2 text\`;
await sql\`CREATE INDEX CONCURRENTLY IF NOT EXISTS
  idx_jobs_status ON jobs(status_v2)\`;`,
  QuickHire: `// cursor pagination — stable under inserts
const page = await db.jobs.find({
  ...(after ? { $or: [{ createdAt: { $lt: after.t } }] } : {}),
}).sort({ createdAt: -1 }).limit(24);`,
}[name] ?? "");
</script>

<style scoped>
/* cursor-spotlight radial on flagship cards */
.spotlight { --mx: 50%; --my: 50%; --spot: 0; }
.spot-glow {
  background: radial-gradient(320px circle at var(--mx) var(--my), rgba(229, 72, 77, 0.13), transparent 65%);
}
/* x-ray visibility toggle — requires html[data-xray] selector */
.xray-note { display: none; }
html[data-xray="on"] .xray-note { display: grid; }
</style>