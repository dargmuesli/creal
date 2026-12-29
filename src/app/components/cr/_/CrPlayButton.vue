<template>
  <button
    :aria-label="label"
    class="hover:border-creal hover:bg-creal hover:text-ink flex shrink-0 items-center justify-center rounded-full border-2"
    :class="[
      size === 'small' ? 'size-9' : 'size-11',
      isPlaying ? 'border-creal bg-creal text-ink' : 'border-paper',
    ]"
    type="button"
    @click="toggle(mix, { queue })"
  >
    <CrIcon class="size-2/5" :name="isPlaying ? 'pause' : 'play'" />
  </button>
</template>

<script setup lang="ts">
const {
  mix,
  queue,
  size = 'medium',
} = defineProps<{
  mix: MixItem
  /** What plays afterwards. */
  queue: MixItem[]
  size?: 'medium' | 'small'
}>()

const store = usePlayerStore()
const { isCurrent, toggle } = usePlayer()
const { t } = useI18n()

const isPlaying = computed(() => isCurrent(mix) && store.isPlaying)
const label = computed(() =>
  isPlaying.value
    ? t('pauseMix', { title: mix.title })
    : t('playMix', { title: mix.title }),
)
</script>

<i18n lang="yaml">
de:
  pauseMix: '{title} pausieren'
  playMix: '{title} abspielen'
en:
  pauseMix: 'Pause {title}'
  playMix: 'Play {title}'
</i18n>
