<template>
  <section
    :aria-label="t('player')"
    class="bg-raised fixed inset-x-0 bottom-0 z-40"
    data-testid="player"
  >
    <div class="bg-line h-1 lg:hidden">
      <div
        class="bg-creal h-full"
        :style="{
          width: `${store.duration ? (store.time / store.duration) * 100 : 0}%`,
        }"
      />
    </div>
    <div
      v-if="store.mix"
      class="md:site-width mr-1 ml-3 grid h-18 grid-cols-[minmax(0,1fr)_auto] items-center gap-1 md:h-24 md:grid-cols-[minmax(0,1fr)_auto_auto] md:gap-7 lg:grid-cols-[minmax(0,22rem)_auto_minmax(0,1fr)_auto]"
    >
      <button
        class="flex min-w-0 items-center gap-3 text-left md:gap-4"
        type="button"
        @click="store.isExpanded = true"
      >
        <span class="sr-only">{{ t('open') }}</span>
        <CrPlayerStage
          v-if="store.mode === 'video'"
          class="w-16 shrink-0 md:w-28"
          stage="dock"
        >
          <CrPlayerCover class="h-full" :mix="store.mix" />
        </CrPlayerStage>
        <CrPlayerCover
          v-else
          class="bg-ink! size-11 shrink-0 md:size-16 [&>svg]:h-9"
          :mix="store.mix"
        />
        <span class="min-w-0">
          <b class="block truncate max-md:text-[15px]">{{ store.mix.title }}</b>
          <span
            class="small block truncate max-md:text-sm"
            :class="store.status === 'failed' ? 'text-error' : 'text-mute'"
          >
            {{ line }}
          </span>
        </span>
      </button>
      <div class="flex items-center gap-1">
        <CrIconButton
          class="max-md:hidden"
          icon="previous"
          :label="t('previous')"
          @click="step(-1)"
        />
        <CrPlayerToggle
          class="max-md:text-creal max-md:size-12 max-md:bg-transparent max-md:hover:bg-transparent max-md:[&>svg]:size-6"
        />
        <CrIconButton
          class="max-md:hidden"
          icon="next"
          :label="t('next')"
          @click="step(1)"
        />
        <CrIconButton
          class="md:hidden"
          icon="close"
          :label="t('closePlayer')"
          @click="close"
        />
      </div>
      <div class="text-mute flex items-center gap-4 max-lg:hidden">
        <span class="small">{{ formatDuration(store.time) }}</span>
        <CrPlayerSeek />
        <span class="small">{{ formatDuration(store.duration) }}</span>
      </div>
      <div class="flex max-md:hidden">
        <CrIconButton
          icon="list"
          :label="t('openList')"
          @click="store.isExpanded = true"
        />
        <CrIconButton icon="close" :label="t('closePlayer')" @click="close" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const store = usePlayerStore()
const { close, step } = usePlayer()
const { t } = useI18n()

const line = computed(() => {
  if (store.status === 'failed') return t('failed')
  if (store.status === 'blocked')
    return t('blocked', { time: formatDuration(store.time) })
  if (store.status === 'loading') return t('loading')
  if (store.song) return `${store.song.artistName} · ${store.song.songName}`

  return store.mix?.date
})
</script>

<i18n lang="yaml">
de:
  blocked: Ab {time} weiterhören
  closePlayer: Player schließen
  failed: Nicht geladen. Nochmal tippen
  loading: Lädt
  open: Player öffnen
  openList: Tracklist und Warteschlange öffnen
  player: Player
en:
  blocked: Tap play to continue at {time}
  closePlayer: Close player
  failed: Didn’t load. Tap to try again
  loading: Loading
  open: Open player
  openList: Open tracklist and queue
  player: Player
</i18n>
