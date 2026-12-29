<template>
  <section
    v-if="store.mix"
    :aria-label="t('player')"
    class="min-h-screen pt-2 pb-12 md:pt-4"
    @keydown.esc="collapse"
  >
    <div class="site-width">
      <div class="-mx-3 mb-3 flex items-center justify-between gap-4">
        <CrIconButton
          ref="collapseButton"
          icon="down"
          :label="t('minimize')"
          @click="collapse"
        />
        <h1 class="font-sans text-[17px] font-bold">{{ t('nowPlaying') }}</h1>
        <CrIconButton icon="close" :label="t('closePlayer')" @click="close" />
      </div>
      <div class="grid gap-5 md:gap-10 lg:grid-cols-[7fr_5fr] lg:gap-15">
        <div class="min-w-0">
          <CrPlayerStage v-if="store.mode === 'video'" stage="full">
            <CrPlayerCover class="h-full" :mix="store.mix" />
          </CrPlayerStage>
          <CrPlayerCover v-else class="aspect-video" :mix="store.mix" />
          <div
            v-if="store.mix.videos.length"
            :aria-label="t('mode')"
            class="border-paper mt-5 grid grid-cols-2 border-2"
            role="group"
          >
            <button
              v-for="{ label, mode } in modes"
              :key="mode"
              :aria-pressed="store.mode === mode"
              class="h-12 text-center font-semibold focus-visible:-outline-offset-4"
              :class="{ 'surface-paper': store.mode === mode }"
              type="button"
              @click="switchMode(mode)"
            >
              {{ label }}
            </button>
          </div>
          <h2 class="title-4 mt-5">{{ store.mix.title }}</h2>
          <p class="small text-mute mt-1.5 mb-3.5">
            {{
              [store.mix.sound, store.mix.date, place]
                .filter(Boolean)
                .join(' · ')
            }}
          </p>
          <p v-if="store.song" aria-live="polite" class="small mb-2 font-bold">
            {{ `${store.song.artistName} · ${store.song.songName}` }}
          </p>
          <CrPlayerSeek />
          <div class="small text-mute flex justify-between">
            <span>{{ formatDuration(store.time) }}</span>
            <span>{{ formatDuration(store.duration) }}</span>
          </div>
          <div class="my-2 flex items-center justify-center gap-5">
            <CrIconButton
              icon="previous"
              :label="t('previous')"
              @click="step(-1)"
            />
            <CrPlayerToggle class="size-19" />
            <CrIconButton icon="next" :label="t('next')" @click="step(1)" />
          </div>
          <div
            v-if="store.status === 'failed'"
            class="border-error mt-3 border-2 p-6"
            role="alert"
          >
            <b>{{ t('failed') }}</b>
            {{ ' ' }}
            <button class="link" type="button" @click="toggle()">
              {{ t('retry') }}
            </button>
          </div>
        </div>
        <div class="min-w-0">
          <template v-if="store.tracklist.length">
            <h2 class="title-4 mb-4">{{ t('tracklist') }}</h2>
            <CrTracklist
              :time="store.time"
              :tracklist="store.tracklist"
              @jump="jump"
            />
          </template>
          <template v-else-if="upNext.length">
            <h2 class="title-4 mb-4">{{ t('upNext') }}</h2>
            <CrMixRow
              v-for="mix in upNext"
              :key="mix.path"
              :mix="mix"
              :queue="store.queue"
            />
          </template>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const store = usePlayerStore()
const { close, seek, step, switchMode, toggle } = usePlayer()
const { t } = useI18n()

const modes = computed(() => [
  { label: t('video'), mode: 'video' as const },
  { label: t('audio'), mode: 'audio' as const },
])
const place = computed(() => store.mix?.event && getEventPlace(store.mix.event))
const upNext = computed(() => {
  const index = store.queue.findIndex((mix) => isSameMix(mix, store.mix))

  return store.queue.slice(index + 1, index + 6)
})

const collapse = () => {
  store.isExpanded = false
}
const jump = (time: number) => {
  seek(time)
  if (!store.isPlaying) toggle()
}

const collapseButton = useTemplateRef('collapseButton')
onMounted(() => (collapseButton.value?.$el as HTMLElement | undefined)?.focus())
</script>

<i18n lang="yaml">
de:
  audio: Nur Audio
  closePlayer: Player schließen
  failed: Dieser Mix konnte nicht geladen werden.
  minimize: Player verkleinern
  mode: Wiedergabe
  nowPlaying: Jetzt läuft
  player: Player
  tracklist: Tracklist
  upNext: Als Nächstes
  video: Video
en:
  audio: Audio only
  closePlayer: Close player
  failed: This mix didn’t load.
  minimize: Minimize player
  mode: Playback
  nowPlaying: Now playing
  player: Player
  tracklist: Tracklist
  upNext: Up next
  video: Video
</i18n>
