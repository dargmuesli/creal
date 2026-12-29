<template>
  <div class="flex min-h-screen flex-col">
    <CrLayoutConsent />
    <CrLayoutHeader :is-overlay="!!route.meta.isHeaderOverlay" />
    <main
      class="flex-1"
      :class="{ 'pt-18 md:pt-22': !route.meta.isHeaderOverlay }"
    >
      <slot />
    </main>
    <CrLayoutFooter />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
</script>
