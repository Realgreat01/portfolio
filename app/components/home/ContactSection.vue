<template>
  <section id="contact" class="section wrap grid grid-cols-1 items-start gap-[clamp(2rem,5vw,4rem)] pb-10 md:grid-cols-[1.1fr_.9fr]">
    <div>
      <p class="mb-3 font-mono text-[0.8rem] uppercase tracking-[0.14em] text-[var(--accent)]">04 — What's next?</p>
      <h2 class="mb-[1.1rem] font-[Space_Grotesk] text-[clamp(2.2rem,5vw,3.2rem)] font-bold leading-[1.04] tracking-[-0.02em]">
        Let's work<br />together.
      </h2>
      <p class="mb-6 max-w-[26rem] leading-relaxed text-[var(--ink-muted)]">
        Open to senior roles, consulting and interesting problems.
        No forms, no funnels — a direct line to me, usually within 24 hours.
      </p>
      <a
        href="mailto:samson.ikuomenisan@gmail.com"
        class="inline-block overflow-wrap-anywhere rounded-[3px] border border-[var(--ink)] px-[1.3rem] py-[0.85rem] font-mono text-[0.85rem] text-[var(--ink)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
      >
        samson.ikuomenisan@gmail.com ↗
      </a>
      <button
        class="ml-3 inline-block cursor-pointer border-none border-b border-dashed border-[var(--hairline)] bg-transparent pb-[0.2rem] font-mono text-[0.76rem] text-[var(--ink-faint)] transition hover:text-[var(--accent)]"
        @click="copyEmail"
      >
        {{ copied ? "✓ copied" : "copy address" }}
      </button>
    </div>

    <div class="flex flex-col gap-2">
      <a
        v-for="c in channels"
        :key="c.label"
        :href="c.href"
        target="_blank"
        rel="noopener"
        class="flex items-baseline gap-4 rounded-[3px] border border-[var(--hairline)] bg-[var(--surface)] px-4 py-3 font-mono text-[0.82rem] text-[var(--ink-muted)] transition hover:translate-x-[3px] hover:border-[var(--accent)] hover:text-[var(--ink)]"
      >
        <span class="w-20 shrink-0 text-[0.68rem] uppercase tracking-[0.1em] text-[var(--ink-faint)]">{{ c.label }}</span>
        <span class="overflow-wrap-anywhere">{{ c.value }}</span>
        <span class="ml-auto text-[var(--accent)]">↗</span>
      </a>
      <div class="mt-2 flex items-center gap-2 font-mono text-[0.72rem] tracking-[0.06em] text-[var(--ink-muted)]">
        <span class="status-dot h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
        <span>STATUS: open to offers · Lagos UTC+1</span>
      </div>
    </div>

    <footer class="col-span-full mt-14 flex flex-wrap justify-between gap-2 border-t border-[var(--hairline-soft)] pt-5 font-mono text-[0.74rem] text-[var(--ink-faint)]">
      <p class="m-0">drcodes.dev — designed &amp; built by Samson O. Ikuomenisan © {{ year }}</p>
      <p class="m-0"><a href="#top" class="hover:text-[var(--accent)]">back to top ↑</a></p>
    </footer>
  </section>
</template>

<script setup lang="ts">
const year = new Date().getFullYear();
const copied = ref(false);
const copyEmail = async () => {
  try {
    await navigator.clipboard?.writeText("samson.ikuomenisan@gmail.com");
    copied.value = true;
    setTimeout(() => { copied.value = false; }, 2000);
  } catch { /* clipboard unavailable */ }
};
const channels = [
  { label: "email", value: "samson.ikuomenisan@gmail.com", href: "mailto:samson.ikuomenisan@gmail.com" },
  { label: "phone", value: "+234 706 221 5229", href: "tel:+2347062215229" },
  { label: "whatsapp", value: "wa.me/+2347062215229", href: "https://wa.me/+2347062215229" },
  { label: "linkedin", value: "in/samsonikuomenisan", href: "https://www.linkedin.com/in/samsonikuomenisan" },
  { label: "github", value: "Realgreat01", href: "https://github.com/Realgreat01" },
];
</script>

<style scoped>
/* pulse animation — cannot be expressed as a utility */
@keyframes pulse {
  0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--accent) 45%, transparent); }
  70% { box-shadow: 0 0 0 7px transparent; }
  100% { box-shadow: 0 0 0 0 transparent; }
}
.status-dot { animation: pulse 2s infinite; }
@media (prefers-reduced-motion: reduce) { .status-dot { animation: none; } }
</style>