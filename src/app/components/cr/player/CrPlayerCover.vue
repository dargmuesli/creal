<template>
  <div class="bg-raised flex items-center justify-center overflow-hidden">
    <img v-if="mix.image" alt="" class="photo" :src="mix.image" />
    <CrLogo v-else class="h-1/2" />
  </div>
</template>

<script setup lang="ts">
const { mix } = defineProps<{ mix: MixItem }>()
</script>
