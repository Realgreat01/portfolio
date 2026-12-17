<template>
  <div class="mx-auto max-w-3xl px-6 py-12">
    <!-- Header -->
    <header class="mb-12 text-center">
      <div class="mb-6 inline-block h-24 w-24 overflow-hidden rounded-full border-2 border-gray-200 dark:border-zinc-800">
        <img src="https://avatars.githubusercontent.com/Realgreat01" alt="Samson O. Ikuomenisan" class="h-full w-full object-cover" />
      </div>
      <h1 class="mb-2 text-4xl font-bold tracking-tight">Samson O. Ikuomenisan</h1>
      <p class="text-lg text-gray-600 dark:text-gray-400">Senior Full-Stack & AI Systems Engineer</p>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-500">Lagos, Nigeria · UTC+1</p>
 <div class="mt-4 flex justify-center">
 <a :href="resumeUrl" target="_blank" rel="noopener" class="inline-flex items-center gap-2 rounded border border-gray-300 px-4 py-2 text-sm transition hover:border-brand hover:text-brand dark:border-zinc-700">
 <span class="i-lucide-file-text h-4 w-4"></span>
 Resume
 </a>
 </div>
    </header>

    <!-- Bio -->
    <section class="prose prose-gray dark:prose-invert mb-12 max-w-none">
      <p>
        I'm a senior full-stack engineer focused on building production systems that are
        <strong>fast, tested, and actually shipped</strong>. I work on AI platforms, fintech backends, and the infrastructure they run on — containers, IaC, evals in CI.
      </p>
      <p>
        Currently founding <a href="https://www.verixinnovations.com" target="_blank" rel="noopener" class="text-brand hover:underline">Verix Innovations</a>, a studio shipping RAG products on pgvector hybrid search over Terraform-provisioned infra. Previously built GreepPay's borderless payment
        frontend, Goalmatic's AI automation platform, and SabInovates' event-driven voice-AI backend.
      </p>
      <p>I instrument what I ship: structured requestId logs, Prometheus golden signals, k6 before/after benchmarks, and eval suites gating every prompt change in CI.</p>
    </section>

    <hr class="my-8 border-gray-200 dark:border-zinc-800" />

    <!-- Skills -->
    <section class="mb-12">
      <h2 class="mb-6 text-2xl font-semibold">Skills</h2>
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

    <hr class="my-8 border-gray-200 dark:border-zinc-800" />

    <!-- Experience -->
    <section class="mb-12">
      <h2 class="mb-6 text-2xl font-semibold">Experience</h2>
      <div class="space-y-8">
        <div v-for="exp in experiences" :key="exp.company" class="border-b border-gray-200 pb-8 last:border-0 dark:border-zinc-800">
          <div class="-mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h2 class="text-lg font-semibold">{{ exp.role }}</h2>
            <span class="text-sm text-gray-500 dark:text-gray-500">{{ exp.duration }}</span>
          </div>
          <p class="-mb-1 text-gray-700 dark:text-gray-400">
            {{ exp.company }}
            <a v-if="exp.website" :href="exp.website" target="_blank" rel="noopener" class="text-brand hover:underline">↗</a>
          </p>
          <p class="mb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-500">
            {{ exp.description }}
          </p>
          <div class="flex flex-wrap gap-2">
            <span v-for="tech in exp.stack" :key="tech" class="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 dark:border-zinc-700 dark:text-gray-400">
              {{ tech }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <hr class="my-8 border-gray-200 dark:border-zinc-800" />

    <!-- Projects -->
    <section class="mb-12 hidden">
      <h2 class="mb-6 text-2xl font-semibold">Projects</h2>
      <div class="space-y-8">
        <div v-for="project in projects" :key="project.name" class="border-b border-gray-200 pb-8 last:border-0 dark:border-zinc-800">
          <h3 class="mb-1 text-lg font-semibold">{{ project.name }}</h3>
          <p class="mb-3 text-sm text-brand">{{ project.category }}</p>
          <p class="mb-4 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {{ project.description }}
          </p>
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
    </section>

    <hr class="my-8 hidden border-gray-200 dark:border-zinc-800" />

    <!-- Find me on -->
    <section class="mb-12">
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
    <footer class="border-t border-gray-200 pt-8 text-center text-sm text-gray-500 dark:border-zinc-800 dark:text-gray-500">
      <p class="mb-1">© {{ new Date().getFullYear() }} Samson O. Ikuomenisan</p>
      <p>Open to senior roles and consulting</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { experiences, projects, skillGroups, resumeUrl } from "~/data/portfolio";

useSeoMeta({
  title: "Samson O. Ikuomenisan — Senior Full-Stack Developer | drcodes.dev",
  description: "Senior full-stack developer building fintech, AI and commerce platforms with Vue, Nuxt, React and NestJS. Founder of Verix Innovations.",
  ogTitle: "Samson O. Ikuomenisan — Senior Full-Stack Developer",
  ogDescription: "Fast, tested, accessible frontend engineering. Open to senior roles and consulting.",
});
</script>
