<template>
  <div class="flex min-h-screen flex-col">
    <CrLayoutConsent />
    <CrLayoutHeader :is-overlay="!!route.meta.isHeaderOverlay" />
    <main
      class="flex-1"
      :class="{ 'pt-18 md:pt-22': !route.meta.isHeaderOverlay }"
      :inert="isMenuOpen"
    >
      <slot />
    </main>
    <CrLayoutFooter :inert="isMenuOpen" />
  </div>
</template>

<script setup lang="ts">
const isMenuOpen = useMenu()
const route = useRoute()
</script>
