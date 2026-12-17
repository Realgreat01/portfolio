<template>
  <header
    class="fixed left-0 right-0 top-0 z-100 border-b border-transparent transition-[background,border-color] duration-250"
    :class="scrolled ? 'bg-[color-mix(in_srgb,var(--bg)_92%,transparent)] backdrop-blur-[10px] border-[var(--hairline-soft)]' : ''"
  >
    <div class="wrap flex items-center gap-6 py-[0.95rem]">
      <a href="#top" class="font-[Space_Grotesk] text-[1.05rem] font-bold tracking-[-0.01em]">
        <span class="font-mono text-[0.92em] text-[var(--ink-muted)]">drcodes</span><span class="text-[var(--accent)]">.dev</span>
      </a>

      <nav class="ml-auto flex gap-6 max-[860px]:hidden" aria-label="Primary">
        <a
          v-for="l in links"
          :key="l.href"
          :href="l.href"
          class="relative py-[0.15rem] text-[0.88rem] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] after:absolute after:bottom-[-3px] after:left-0 after:h-[1.5px] after:bg-[var(--accent)] after:transition-[right] after:duration-250 after:content-['']"
          :class="activeSection === l.href.slice(1) ? 'text-[var(--ink)] after:right-0' : 'after:right-full hover:after:right-0'"
        >
          <span class="mr-1 font-mono text-[0.68rem] text-[var(--accent)]">{{ l.num }}</span>{{ l.label }}
        </a>
      </nav>

      <div class="flex items-center gap-[0.45rem] max-[860px]:hidden">
        <button class="cursor-pointer rounded-[4px] border border-[var(--hairline)] bg-transparent px-[0.7rem] py-[0.4rem] font-mono text-[0.72rem] tracking-[0.04em] text-[var(--ink-muted)] transition hover:border-[var(--ink-muted)] hover:text-[var(--ink)]" @click="openPalette" title="Command palette (⌘K)">
          ⌘K
        </button>
        <button
          class="cursor-pointer rounded-[4px] border px-[0.7rem] py-[0.4rem] font-mono text-[0.72rem] tracking-[0.04em] transition"
          :class="xrayEnabled
            ? 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_8%,transparent)] text-[var(--accent)]'
            : 'border-[var(--hairline)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--ink-muted)] hover:text-[var(--ink)]'"
          @click="toggleXray" title="X-Ray mode (⌘I)" :aria-pressed="xrayEnabled"
        >
          x-ray
        </button>
        <button
          class="grid h-[1.9rem] w-8 cursor-pointer place-items-center rounded-[4px] border border-[var(--hairline)] bg-transparent p-0 transition hover:border-[var(--ink-muted)]"
          :aria-label="`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`"
          @click="toggle"
        >
          <span class="inline-block transition-transform duration-450 [transition-timing-function:cubic-bezier(.22,1,.36,1)]" :class="{ '[transform:rotate(220deg)]': theme === 'dark' }">{{ theme === "light" ? "☾" : "☀︎" }}</span>
        </button>
        <a :href="resumeUrl" target="_blank" rel="noopener" class="rounded-[4px] border border-[var(--hairline)] bg-transparent px-[0.7rem] py-[0.4rem] font-mono text-[0.72rem] tracking-[0.04em] text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]">résumé</a>
      </div>

      <button class="ml-auto cursor-pointer border-none bg-transparent p-[0.4rem] max-[860px]:block hidden" :aria-expanded="menuOpen" aria-label="Menu" @click="menuOpen = !menuOpen">
        <span class="block h-[1.5px] w-5 bg-[var(--ink)] transition-transform" :class="menuOpen ? '[transform:rotate(45deg)]' : '[transform:translateY(-3px)]'" />
        <span class="mt-[5px] block h-[1.5px] w-5 bg-[var(--ink)] transition-transform" :class="menuOpen ? '[transform:rotate(-45deg)]' : ''" />
      </button>
    </div>

    <div
      class="flex max-h-0 flex-col overflow-hidden border-b border-[var(--hairline)] bg-[var(--bg)] transition-[max-height] duration-350 max-[860px]:max-h-[24rem] max-[860px]:visible"
      :class="menuOpen ? 'max-[860px]:max-h-[24rem]' : 'max-[860px]:max-h-0'"
    >
      <a v-for="l in links" :key="l.href" :href="l.href" class="border-b border-[var(--hairline-soft)] px-[clamp(1.5rem,5vw,3rem)] py-3 text-[0.98rem] text-[var(--ink-muted)]" @click="menuOpen = false">
        <span class="mr-1 font-mono text-[0.68rem] text-[var(--accent)]">{{ l.num }}</span>{{ l.label }}
      </a>
      <a :href="resumeUrl" target="_blank" rel="noopener" class="px-[clamp(1.5rem,5vw,3rem)] py-3 text-[0.98rem] text-[var(--accent)]">résumé ↗</a>
      <button class="bg-transparent px-[clamp(1.5rem,5vw,3rem)] py-3 text-left font-mono text-[0.8rem] text-[var(--ink-faint)]" @click="toggleXray">x-ray mode · ⌘I</button>
    </div>
  </header>
</template>

<script setup lang="ts">
import { resumeUrl } from "~/data/portfolio";

const links = [
  { href: "#about", label: "about", num: "01" },
  { href: "#experience", label: "experience", num: "02" },
  { href: "#work", label: "work", num: "03" },
  { href: "#contact", label: "contact", num: "04" },
];

const palette = inject<{ openPalette: () => void }>("palette", { openPalette: () => {} });
const { theme, toggle } = useTheme();
const { enabled: xrayEnabled, toggle: toggleXray } = useXray();
const menuOpen = ref(false);
const scrolled = ref(false);
const activeSection = ref("");

const openPalette = () => palette.openPalette();

let io: IntersectionObserver | undefined;
let onScroll: () => void;

onMounted(() => {
  onScroll = () => { scrolled.value = window.scrollY > 20; };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) activeSection.value = e.target.id; }),
    { rootMargin: "-40% 0px -55% 0px" },
  );
  links.forEach((l) => {
    const el = document.querySelector(l.href);
    if (el) io!.observe(el);
  });
});
onBeforeUnmount(() => { window.removeEventListener("scroll", onScroll); io?.disconnect(); });
</script>