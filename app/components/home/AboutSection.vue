<template>
  <section id="about" class="section wrap">
    <h2 class="section-title"><span class="mono no">01.</span> About</h2>

    <div class="grid grid-cols-1 gap-[clamp(2rem,5vw,4rem)] md:grid-cols-[1.15fr_.85fr]">
      <div>
        <p class="mb-[1.1rem] text-[1.16rem] leading-relaxed text-[var(--ink)]">
          Engineer, founder, and the person you call when an AI feature has to
          be <em class="font-semibold not-italic text-[var(--accent)]">fast, grounded, tested — and actually in production</em>.
        </p>
        <p class="mb-[1.1rem] leading-relaxed text-[var(--ink-muted)]">
          My trajectory started with the Google Africa Developer Scholarship in
          2020. Since then: GreepPay's borderless payment frontend (Playwright
          E2E on money-critical flows), Goalmatic's AI automation platform
          (bounded agents, MCP, Langfuse-traced LLM calls with provider
          failover), and SabInovates' event-driven voice-AI backend (BullMQ,
          outbox pattern, chaos-tested idempotency) — plus founding
          <a href="https://www.verixinnovations.com" target="_blank" rel="noopener" class="text-[var(--accent)] hover:underline">Verix Innovations</a>,
          a studio shipping RAG products on pgvector hybrid search over
          Terraform-provisioned infra.
        </p>
        <p class="mb-[1.1rem] leading-relaxed text-[var(--ink-muted)]">
          I instrument what I ship: structured requestId logs, Prometheus
          golden signals, k6 before/after benchmarks, and eval suites gating
          every prompt change in CI. Boring parts included — expand-and-contract
          migrations, CREATE INDEX CONCURRENTLY, lock timeouts.
        </p>
        <p class="mono text-[0.72rem] leading-relaxed text-[var(--accent)]">
          [x-ray] this page: zero animation libraries · canvas telemetry halts when idle · x-ray overlay is pure CSS · same engineering discipline as the products it describes
        </p>
      </div>

      <div class="flex flex-col gap-6">
        <div v-for="group in skillGroups" :key="group.label">
          <h3 class="mb-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[var(--accent)]">{{ group.label }}</h3>
          <ul class="grid grid-cols-1 gap-x-3 gap-y-1 list-none p-0 sm:grid-cols-2">
            <li v-for="item in group.items" :key="item.name" class="flex items-baseline gap-[0.45rem] text-[0.88rem] text-[var(--ink-muted)]">
              <span class="text-[0.8em] text-[var(--accent)]" aria-hidden="true">▹</span>{{ item.name }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { skillGroups } from "~/data/portfolio";
</script>