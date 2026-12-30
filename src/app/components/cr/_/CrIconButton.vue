<template>
  <button
    :aria-label="label"
    class="hover:text-creal flex size-12 shrink-0 items-center justify-center"
    :title="label"
    type="button"
  >
    <CrIcon class="size-6" :name="icon" />
  </button>
</template>

<script setup lang="ts">
const { icon, label } = defineProps<{
  icon:
    'close' | 'down' | 'list' | 'menu' | 'next' | 'pause' | 'play' | 'previous'
  label: string
}>()
</script>
