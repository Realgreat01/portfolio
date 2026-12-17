<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
// Dark mode detection
const isDark = ref(false)

onMounted(() => {
  const saved = localStorage.getItem('dark-mode')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

  if (saved === 'true' || (!saved && prefersDark)) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  }
})

const toggleDark = () => {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark')
  localStorage.setItem('dark-mode', String(isDark.value))
}

provide('isDark', isDark)
provide('toggleDark', toggleDark)
</script>