<template>
  <Teleport to="body">
    <div
      v-if="open"
      ref="overlayRef"
      class="fixed inset-0 z-200 flex justify-center bg-[color-mix(in_srgb,var(--ink)_35%,transparent)] pt-[14vh] backdrop-blur-[3px]"
      tabindex="-1"
      @click.self="close"
      @keydown.esc="close"
    >
      <div class="w-[min(30rem,calc(100vw-2.5rem))] overflow-hidden rounded-lg border border-[var(--hairline)] bg-[var(--surface)] shadow-[0_24px_60px_var(--shadow)]" role="dialog" aria-label="Command palette" aria-modal="true">
        <div class="flex items-center gap-3 border-b border-[var(--hairline-soft)] px-[1.1rem] py-[0.9rem]">
          <span class="font-mono text-[0.9rem] text-[var(--accent)]">⌘</span>
          <input
            ref="inputRef"
            v-model="query"
            type="text"
            placeholder="Jump to section, run a command…"
            aria-label="Command input"
            class="flex-1 border-none bg-transparent text-[0.98rem] text-[var(--ink)] outline-none placeholder:text-[var(--ink-faint)]"
            @keydown.down.prevent="move(1)"
            @keydown.up.prevent="move(-1)"
            @keydown.enter.prevent="run(selected)"
          />
        </div>
        <ul class="m-0 max-h-[18rem] list-none overflow-y-auto p-[0.4rem]" role="listbox">
          <li
            v-for="(cmd, i) in filtered"
            :key="cmd.id"
            role="option"
            :aria-selected="i === selected"
            class="flex cursor-pointer items-baseline gap-4 rounded-[5px] px-3 py-2 text-[0.93rem] text-[var(--ink-muted)]"
            :class="i === selected ? 'bg-[var(--chip)] text-[var(--ink)]' : ''"
            @click="run(cmd)"
            @mouseenter="selected = i"
          >
            <span class="w-[3.4rem] shrink-0 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[var(--accent)]">{{ cmd.hint }}</span>
            <span>{{ cmd.label }}</span>
          </li>
          <li v-if="!filtered.length" class="cursor-default px-3 py-2 text-[0.93rem] text-[var(--ink-faint)]">No matching command</li>
        </ul>
        <p class="m-0 border-t border-[var(--hairline-soft)] px-[1.1rem] py-[0.6rem] font-mono text-[0.7rem] tracking-[0.04em] text-[var(--ink-faint)]">↑↓ navigate · ↵ select · esc close</p>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { resumeUrl } from "~/data/portfolio";

interface Command { id: string; label: string; hint: string; action: () => void; }

const emit = defineEmits<{ xray: [boolean] }>();
const open = ref(false);
const query = ref("");
const selected = ref(0);
const inputRef = ref<HTMLInputElement>();
const overlayRef = ref<HTMLElement>();

const { theme, toggle } = useTheme();
const { toggle: toggleXray, enabled } = useXray();

const commands = computed<Command[]>(() => [
  { id: "home", label: "Go to top", hint: "goto", action: () => scrollTo("#top") },
  { id: "about", label: "Go to About", hint: "goto", action: () => scrollTo("#about") },
  { id: "experience", label: "Go to Experience", hint: "goto", action: () => scrollTo("#experience") },
  { id: "work", label: "Go to Selected work", hint: "goto", action: () => scrollTo("#work") },
  { id: "contact", label: "Go to Contact", hint: "goto", action: () => scrollTo("#contact") },
  {
    id: "xray", label: enabled.value ? "X-Ray mode: on — turn off" : "X-Ray mode: off — turn on", hint: "toggle",
    action: () => { toggleXray(); emit("xray", !enabled.value); },
  },
  {
    id: "theme", label: `Switch to ${theme.value === "light" ? "dark" : "light"} mode`, hint: "toggle",
    action: () => toggle(),
  },
  {
    id: "email", label: "Copy email address", hint: "copy",
    action: () => navigator.clipboard?.writeText("samson.ikuomenisan@gmail.com"),
  },
  {
    id: "resume", label: "Download résumé", hint: "open",
    action: () => window.open(resumeUrl, "_blank"),
  },
]);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return q ? commands.value.filter((c) => c.label.toLowerCase().includes(q) || c.hint.includes(q)) : commands.value;
});

watch(filtered, () => { selected.value = 0; });

const scrollTo = (sel: string) => {
  document.querySelector(sel)?.scrollIntoView({ behavior: "smooth" });
};

const move = (dir: number) => {
  selected.value = (selected.value + dir + filtered.value.length) % filtered.value.length;
};

const run = (cmd?: Command) => {
  if (!cmd) return;
  cmd.action();
  close();
};

const openPalette = () => {
  open.value = true;
  query.value = "";
  nextTick(() => inputRef.value?.focus());
};
const close = () => { open.value = false; };

defineExpose({ openPalette });

let onKey: (e: KeyboardEvent) => void;
onMounted(() => {
  onKey = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      open.value ? close() : openPalette();
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "i") {
      e.preventDefault();
      toggleXray();
    }
  };
  window.addEventListener("keydown", onKey);
});
onBeforeUnmount(() => window.removeEventListener("keydown", onKey));
</script>