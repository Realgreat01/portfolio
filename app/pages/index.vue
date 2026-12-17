<template>
  <div class="page">
    <HomeSiteNav />
    <main>
      <HomeHeroSection />
      <HomeAboutSection />
      <HomeExperienceSection />
      <HomeProjectsSection />
      <HomeContactSection />
    </main>
    <HomeCommandPalette ref="paletteRef" />
  </div>
</template>

<script setup lang="ts">
const paletteRef = ref<{ openPalette: () => void }>();

// Expose palette opener to nav
provide("palette", { openPalette: () => paletteRef.value?.openPalette() });

useSeoMeta({
  title: "Samson O. Ikuomenisan — Senior Full-Stack Developer | drcodes.dev",
  description:
    "Senior full-stack developer building fintech, AI and commerce platforms with Vue, Nuxt, React and NestJS. Founder of Verix Innovations. drcodes.dev — frontend engineering showcase.",
  ogTitle: "Samson O. Ikuomenisan — Senior Full-Stack Developer",
  ogDescription:
    "Fast, tested, accessible frontend engineering. Open to senior roles and consulting.",
});
</script>

<style scoped>
.page { min-height: 100vh; }
</style>
