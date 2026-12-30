<template>
  <svg aria-hidden="true" class="shrink-0" viewBox="0 0 24 24">
    <path :d="PATHS[name]" fill="currentColor" />
  </svg>
</template>

<script setup lang="ts">
const PATHS = {
  close:
    'M5.5 4L4 5.5 10.5 12 4 18.5 5.5 20 12 13.5 18.5 20 20 18.5 13.5 12 20 5.5 18.5 4 12 10.5z',
  down: 'M4 8l1.7-1.7L12 12.6l6.3-6.3L20 8l-8 8z',
  list: 'M3 5h18v2.2H3zM3 11h18v2.2H3zM3 17h12v2.2H3z',
  menu: 'M3 7h18v2.2H3zM3 15h18v2.2H3z',
  next: 'M4 4v16l11-8zM16 4h4v16h-4z',
  pause: 'M5 4h5v16H5zM14 4h5v16h-5z',
  play: 'M6 3.5v17L20 12z',
  previous: 'M20 4v16L9 12zM4 4h4v16H4z',
}

const { name } = defineProps<{
  name:
    'close' | 'down' | 'list' | 'menu' | 'next' | 'pause' | 'play' | 'previous'
}>()
</script>
