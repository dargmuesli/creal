<template>
  <button
    :aria-label="label"
    class="bg-creal text-ink hover:bg-creal-bright flex size-15 shrink-0 items-center justify-center rounded-full"
    :title="label"
    type="button"
    @click="toggle()"
  >
    <CrSpinner v-if="store.status === 'loading'" />
    <CrIcon
      v-else
      class="size-2/5"
      :name="store.isPlaying ? 'pause' : 'play'"
    />
  </button>
</template>

<script setup lang="ts">
const store = usePlayerStore()
const { toggle } = usePlayer()
const { t } = useI18n({ useScope: 'global' })

const label = computed(() => (store.isPlaying ? t('pause') : t('play')))
</script>
