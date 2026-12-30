<template>
  <CrPlayerStage :is-active="isShown" stage="page">
    <template v-if="!isShown">
      <img
        v-if="mix.image"
        :alt="mix.fileName === FEATURED_MIX ? t('imageAlt') : ''"
        class="photo"
        height="900"
        :src="mix.image"
        width="1600"
      />
      <button
        :aria-label="label"
        class="bg-creal text-ink hover:bg-creal-bright absolute top-1/2 left-1/2 flex aspect-square w-15 -translate-1/2 items-center justify-center rounded-full md:w-[9.2%]"
        type="button"
        @click="toggle(mix, { mode: 'video', queue })"
      >
        <CrIcon
          class="size-2/5"
          :class="{ 'translate-x-[5%]': !isPlaying }"
          :name="isPlaying ? 'pause' : 'play'"
        />
      </button>
    </template>
    <div
      v-else-if="store.isRevealed"
      class="absolute inset-x-0 bottom-0 z-20 flex items-center gap-4 bg-linear-to-t from-black/85 to-transparent px-6 pt-10 pb-4"
    >
      <CrPlayerToggle />
      <span class="small max-md:hidden">{{ formatDuration(store.time) }}</span>
      <CrPlayerSeek />
      <span class="small max-md:hidden">
        {{ formatDuration(store.duration) }}
      </span>
    </div>
  </CrPlayerStage>
</template>

<script setup lang="ts">
const { mix, queue } = defineProps<{ mix: MixItem; queue: MixItem[] }>()

const store = usePlayerStore()
const { isCurrent, toggle } = usePlayer()
const { t } = useI18n()

const isShown = computed(() => isCurrent(mix, 'video') && store.isLoaded)
const isPlaying = computed(() => isCurrent(mix) && store.isPlaying)
const label = computed(() => {
  if (isPlaying.value) return t('pause')

  return mix.videos.length ? t('playVideo') : t('play')
})
</script>

<i18n lang="yaml">
de:
  imageAlt: cReal an den Decks unter einem großen leuchtenden Dreieck
  playVideo: Video abspielen
en:
  imageAlt: cReal at the decks under a large glowing triangle
  playVideo: Play video
</i18n>
