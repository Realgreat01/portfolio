<template>
  <div class="mx-auto max-w-3xl px-6 py-12">
    <!-- Header -->
    <header class="reveal mb-12 text-center">
      <div class="mb-6 inline-block h-40 w-40 overflow-hidden rounded-full border-2 border-gray-200 dark:border-zinc-800">
        <img src="/profile-picture.jpeg" alt="Samson O. Ikuomenisan" class="h-full w-full object-cover" />
      </div>
      <h1 class="mb-2 font-[Newsreader] text-4xl font-bold tracking-tight">Samson O. Ikuomenisan</h1>
      <p class="text-lg text-gray-600 dark:text-gray-400">Senior Full-Stack & AI Systems Engineer</p>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-500">Nigeria · UTC+1</p>
      <div class="mt-4 flex justify-center">
        <a :href="resumeUrl" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded border border-gray-300 px-4 py-2 text-sm transition hover:border-brand hover:text-brand dark:border-zinc-700">
          <span class="i-lucide-file-text h-4 w-4"></span>
          Resume
        </a>
      </div>
    </header>

    <!-- Bio -->
    <section class="reveal text-sm md:text-base prose prose-gray dark:prose-invert mb-12 max-w-none">
      <p>
        I'm a <strong>senior full-stack and AI systems engineer</strong> with 4+ years of experience shipping production software across fintech, AI automation, and infrastructure. I build systems that are <strong>fast, tested, observable, and actually deployed</strong> — not prototypes that sit in
        staging forever.
      </p>
      <p>
        My work spans the full stack: <strong>Vue 3 and TypeScript frontends</strong>, <strong>Node.js and Python backends</strong>, <strong>PostgreSQL and Redis data layers</strong>, and <strong>Docker/Terraform infrastructure</strong>. I'm currently founding
        <a href="https://www.verixinnovations.com" target="_blank" rel="noopener" class="text-brand hover:underline">Verix Innovations</a>, where we're building RAG products on pgvector hybrid search over Terraform-provisioned infrastructure.
      </p>
      <!-- <p>
        Previously, I led frontend architecture at Greep Technologies building borderless payment interfaces, developed core AI platform features at Goalmatic, and built event-driven voice-AI backends at SabInovates. I've worked across product engineering, ecosystem development, and technical
        leadership roles—including campus coordination for Google Africa Developer Scholarship and UNESCO SDG4Youth Network.
      </p> -->
      <p>
        I instrument what I ship: structured logging, Prometheus metrics, load testing with k6, and eval suites gating every prompt change in CI. Aside from software engineering, I hold a degree in Dentistry and Dental Surgery — and I'm deeply interested in companies working at the intersection of
        AI and healthcare.
      </p>
    </section>

    <hr class="reveal my-8 border-gray-200 dark:border-zinc-800" />

    <!-- Skills -->
    <section class="reveal mb-12">
      <h2 class="mb-6 font-[Newsreader] text-2xl font-semibold">Skills</h2>
      <div class="space-y-6">
        <div v-for="group in skillGroups" :key="group.label">
          <h3 class="mb-3 text-sm font-semibold uppercase tracking-wide text-brand">{{ group.label }}</h3>
          <div class="grid gap-1.5 grid-cols-2 lg:grid-cols-3">
            <div v-for="item in group.items" :key="item.name" class="flex items-center gap-2 text-sm">
              <Icon :name="item.icon" class="h-4 w-4 flex-shrink-0" />
              <span class="text-gray-700 dark:text-gray-300">{{ item.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <hr class="reveal my-8 border-gray-200 dark:border-zinc-800" />

    <!-- Experience -->
    <section class="reveal mb-12">
      <h2 class="mb-6 font-[Newsreader] text-2xl font-semibold">Experience</h2>
      <div class="space-y-8">
        <div v-for="exp in experiences" :key="exp.company" class="border-b border-gray-200 pb-8 last:border-0 dark:border-zinc-800">
          <div class="-mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h2 class="font-[Newsreader] text-lg font-semibold">{{ exp.role }}</h2>
            <span class="text-sm text-gray-500 dark:text-gray-500">{{ exp.type }} · {{ exp.duration }}</span>
          </div>
          <p class="-mb-1 text-gray-700 dark:text-gray-400">
            {{ exp.company }}
            <a v-if="exp.website" :href="exp.website" target="_blank" rel="noopener" class="text-brand hover:underline">↗</a>
          </p>
          <p class="mb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-500">
            {{ exp.description }}
          </p>
        </div>
      </div>
    </section>

    <hr class="reveal my-8 border-gray-200 dark:border-zinc-800" />

    <!-- Projects -->
    <section class="reveal mb-12">
      <h2 class="mb-6 font-[Newsreader] text-2xl font-semibold">Case Studies</h2>
      <div class="space-y-8">
        <div v-for="project in flagshipProjects" :key="project.name" class="border-b border-gray-200 pb-8 last:border-0 dark:border-zinc-800">
          <h3 class="mb-1 font-[Newsreader] text-lg font-semibold">{{ project.name }}</h3>
          <p class="mb-3 text-sm text-brand">{{ project.category }}</p>
          <p class="mb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {{ project.description }}
          </p>
          <dl class="mb-4 space-y-2 text-sm">
            <div>
              <dt class="font-semibold text-gray-700 dark:text-gray-300">Architecture</dt>
              <dd class="text-gray-600 dark:text-gray-400">{{ project.xray.architecture }}</dd>
            </div>
            <div>
              <dt class="font-semibold text-gray-700 dark:text-gray-300">Trade-offs</dt>
              <dd class="text-gray-600 dark:text-gray-400">{{ project.xray.tradeoff }}</dd>
            </div>
          </dl>
          <div class="mb-4 flex flex-wrap gap-2">
            <span v-for="tool in project.tools" :key="tool" class="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 dark:border-zinc-700 dark:text-gray-400">
              {{ tool }}
            </span>
          </div>
          <div class="flex gap-3">
            <a :href="project.website" target="_blank" rel="noopener" class="inline-flex items-center gap-1 rounded border border-gray-300 px-3 py-1.5 text-sm transition hover:border-brand hover:text-brand dark:border-zinc-700">
              <span class="i-lucide-external-link h-4 w-4"></span>
              Live
            </a>
            <a v-if="project.github" :href="project.github" target="_blank" rel="noopener" class="inline-flex items-center gap-1 rounded border border-gray-300 px-3 py-1.5 text-sm transition hover:border-brand hover:text-brand dark:border-zinc-700">
              <span class="i-simple-icons-github h-4 w-4"></span>
              Code
            </a>
          </div>
        </div>
      </div>

      <!-- Other projects, compact -->
      <div class="mt-8">
        <p class="mb-3 text-sm font-semibold text-gray-700 dark:text-gray-300">More projects</p>
        <ul class="space-y-2">
          <li v-for="project in otherProjects" :key="project.name" class="text-xs flex flex-wrap items-baseline justify-between gap-2 md:text-sm">
            <a :href="project.website" target="_blank" rel="noopener" class="font-medium text-gray-700 transition hover:text-brand dark:text-gray-300">{{ project.name }} <span class="text-brand">↗</span></a>
            <span class="text-gray-500 dark:text-gray-500">{{ project.category }}</span>
          </li>
        </ul>
      </div>
    </section>

    <hr class="reveal my-8 border-gray-200 dark:border-zinc-800" />

    <!-- Find me on -->
    <section class="reveal mb-12">
      <p class="mb-4 text-gray-600 dark:text-gray-400">Find me on</p>
      <div class="flex flex-wrap gap-4">
        <a href="https://github.com/Realgreat01" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-gray-600 transition hover:text-brand dark:text-gray-400">
          <span class="i-simple-icons-github h-5 w-5"></span>
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/samsonikuomenisan" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-gray-600 transition hover:text-brand dark:text-gray-400">
          <span class="i-simple-icons-linkedin h-5 w-5"></span>
          LinkedIn
        </a>
        <a href="mailto:samson.ikuomenisan@gmail.com" class="inline-flex items-center gap-2 text-gray-600 transition hover:text-brand dark:text-gray-400">
          <span class="i-lucide-mail h-5 w-5"></span>
          Email
        </a>
        <a :href="resumeUrl" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-gray-600 transition hover:text-brand dark:text-gray-400">
          <span class="i-lucide-file-text h-5 w-5"></span>
          Resume
        </a>
      </div>
    </section>

    <!-- Footer -->
    <footer class="reveal border-t border-gray-200 pt-8 text-center text-sm text-gray-500 dark:border-zinc-800 dark:text-gray-500">
      <p class="mb-1">© {{ new Date().getFullYear() }} Samson O. Ikuomenisan</p>
      <p>Open to senior roles and consulting</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { experiences, projects, skillGroups, resumeUrl } from "~/data/portfolio";

useRevealOnScroll();

const flagshipProjects = projects.slice(0, 3);
const otherProjects = projects.slice(3);

useSeoMeta({
  title: "Samson O. Ikuomenisan — Senior Full-Stack Developer | drcodes.dev",
  description: "Senior full-stack developer building fintech, AI and commerce platforms with Vue, Nuxt, React and NestJS. Founder of Verix Innovations.",
  ogTitle: "Samson O. Ikuomenisan — Senior Full-Stack Developer",
  ogDescription: "Fast, tested, accessible frontend engineering. Open to senior roles and consulting.",
});
</script>

<style>
/* Scroll-reveal: sections fade + rise as they enter the viewport */
.reveal {
  opacity: 0;
  transform: translateY(16px);
  transition:
    opacity 0.5s ease-out,
    transform 0.5s ease-out;
}
.reveal-in {
  opacity: 1;
  transform: translateY(0);
}
@media (prefers-reduced-motion: reduce) {
  .reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
