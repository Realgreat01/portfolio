<template>
  <section id="experience" class="section wrap">
    <h2 class="section-title whitespace-normal">
      <span class="mono no">02.</span> Career trajectory
      <span class="ml-1 font-mono text-[0.72rem] text-[var(--ink-faint)]">{{ filtered.length }} / {{ experiences.length }}</span>
    </h2>

    <div class="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter career tracks">
      <button
        v-for="f in filters"
        :key="f.id"
        class="cursor-pointer rounded-full border px-[0.95rem] py-[0.45rem] font-mono text-[0.76rem] tracking-[0.04em] transition"
        :class="activeTrack === f.id
          ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
          : 'border-[var(--hairline)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--ink-muted)] hover:text-[var(--ink)]'"
        @click="activeTrack = f.id"
      >
        {{ f.label }} <span class="opacity-55">{{ f.n }}</span>
      </button>
    </div>

    <TransitionGroup name="flip" tag="div" class="flex flex-col">
      <article
        v-for="e in filtered"
        :key="e.company"
        class="border-b border-[var(--hairline-soft)] first:border-t"
        data-xray-target
      >
        <button
          class="grid w-full cursor-pointer grid-cols-[9.5rem_1fr_auto_2rem] items-center gap-5 bg-transparent p-[1.05rem_0.6rem] text-left text-[var(--ink)] transition hover:bg-[var(--chip)] max-[720px]:grid-cols-[1fr_2rem] max-[720px]:[grid-template-areas:'main_caret'_'period_badge'] max-[720px]:gap-y-[0.3rem]"
          :aria-expanded="expanded === e.company"
          @click="toggleExpand(e.company)"
        >
          <span class="font-mono text-[0.74rem] tracking-[0.02em] text-[var(--ink-faint)] max-[720px]:[grid-area:period]">{{ e.duration }}</span>
          <span class="flex min-w-0 flex-col gap-[0.12rem] max-[720px]:[grid-area:main]">
            <span class="font-[Space_Grotesk] text-[1rem] font-semibold">{{ e.role }}</span>
            <span class="text-[0.88rem] text-[var(--ink-muted)]">
              {{ e.company }}
              <a v-if="e.website" :href="e.website" target="_blank" rel="noopener" class="font-mono text-[0.8em] text-[var(--accent)]" @click.stop>↗</a>
            </span>
          </span>
          <span
            class="rounded-full border px-2 py-1 font-mono text-[0.64rem] uppercase tracking-[0.12em] max-[720px]:[grid-area:badge] max-[720px]:justify-self-end"
            :class="e.track === 'product'
              ? 'border-[color-mix(in_srgb,var(--accent)_45%,transparent)] text-[var(--accent)]'
              : 'border-[var(--hairline)] text-[var(--ink-faint)]'"
          >{{ e.track === "product" ? "product" : "ecosystem" }}</span>
          <span class="justify-self-end text-[1.1rem] text-[var(--ink-faint)] transition-transform max-[720px]:[grid-area:caret]" :class="{ 'rotate-45 text-[var(--accent)]': expanded === e.company }">+</span>
        </button>

        <div v-show="expanded === e.company" class="px-[0.6rem] pb-5 pl-[12.3rem] max-[720px]:pl-[0.6rem]">
          <p class="mb-[0.9rem] max-w-[42rem] text-[0.95rem] leading-relaxed text-[var(--ink-muted)]">{{ e.description }}</p>
          <ul class="flex flex-wrap gap-[0.45rem] list-none p-0">
            <li v-for="h in e.highlights" :key="h" class="rounded-[3px] border border-[var(--hairline)] px-2 py-1 font-mono text-[0.72rem] text-[var(--ink-muted)]">{{ h }}</li>
          </ul>
          <p class="mt-4 font-mono text-[0.7rem] text-[var(--accent)]">
            [x-ray] {{ e.type }} · {{ e.duration }} · track: {{ e.track }} · highlights: {{ e.highlights.length }}
          </p>
        </div>
      </article>
    </TransitionGroup>
  </section>
</template>

<script setup lang="ts">
import { experiences } from "~/data/portfolio";

type Filter = "all" | "product" | "ecosystem";
const filters = [
  { id: "all" as Filter, label: "All roles", n: experiences.length },
  { id: "product" as Filter, label: "Product & Fintech", n: experiences.filter((e) => e.track === "product").length },
  { id: "ecosystem" as Filter, label: "Ecosystem & Global", n: experiences.filter((e) => e.track === "ecosystem").length },
];
const activeTrack = ref<Filter>("all");
const filtered = computed(() =>
  activeTrack.value === "all" ? experiences : experiences.filter((e) => e.track === activeTrack.value),
);

const expanded = ref<string | null>(experiences[0]?.company ?? null);
const toggleExpand = (company: string) => {
  expanded.value = expanded.value === company ? null : company;
};
</script>

<style scoped>
/* FLIP-style transitions on filter change — cannot be expressed as utilities */
.flip-move { transition: transform .45s cubic-bezier(.34, 1.56, .64, 1); }
.flip-enter-active { transition: opacity .3s ease, transform .3s ease; }
.flip-leave-active { transition: opacity .2s ease; position: absolute; inset-inline: 0; }
.flip-enter-from { opacity: 0; transform: translateY(14px); }
.flip-leave-to { opacity: 0; }
</style>