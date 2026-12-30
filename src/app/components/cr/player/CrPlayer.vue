<template>
  <div>
    <!-- Mixes use an audio element, as phones pause a video element once their screen locks. -->
    <audio
      ref="audio"
      crossorigin="anonymous"
      preload="none"
      v-on="mediaListeners"
    />
    <div
      v-show="isVideoShown"
      class="overflow-clip bg-black"
      :class="
        stageName === 'dock'
          ? 'pointer-events-none fixed z-41'
          : 'absolute z-10 cursor-pointer'
      "
      :style="stageRect"
      @click="toggle()"
    >
      <video
        ref="video"
        class="h-full w-full object-cover"
        :class="{ 'opacity-0': !store.isRevealed }"
        crossorigin="anonymous"
        playsinline
        preload="none"
        v-on="mediaListeners"
      />
      <Transition
        leave-active-class="transition-opacity duration-700 ease-out [&_[data-warning]]:opacity-0"
        leave-to-class="opacity-0"
      >
        <CrPlayerWarning v-if="isVideoShown && !store.isRevealed" />
      </Transition>
    </div>
    <CrPlayerFull v-if="store.isExpanded && store.mix" />
    <CrPlayerDock v-else-if="store.mix" ref="dock" :inert="isMenuOpen" />
  </div>
</template>

<script setup lang="ts">
import { useEventListener, useResizeObserver } from '@vueuse/core'

const isMenuOpen = useMenu()
const store = usePlayerStore()
const { pause, restore, seek, step, toggle } = usePlayer()
const { mixes } = await useCatalog()

// media elements
const audio = useTemplateRef<HTMLMediaElement>('audio')
const video = useTemplateRef<HTMLMediaElement>('video')

onMounted(() => {
  store.audioElement = audio.value ?? undefined
  store.videoElement = video.value ?? undefined
})

const POSITION_WRITE_INTERVAL_MS = 5000
let positionWrittenAt = 0
const writePosition = () => {
  positionWrittenAt = Date.now()

  if (store.mix)
    writePlaybackPosition({
      mode: store.mode,
      time: store.time,
      trackKey: store.mix.path,
    })
}

// Only the element in charge may change the state, the other one still reports while it winds down.
const forActive =
  (handler: (media: HTMLMediaElement) => void) => (event: Event) => {
    const media = event.target as HTMLMediaElement

    if (
      media.hasAttribute('src') &&
      media === (store.mode === 'video' ? video.value : audio.value)
    )
      handler(media)
  }
const mediaListeners = {
  durationchange: forActive((media) => {
    if (Number.isFinite(media.duration)) store.duration = media.duration
  }),
  ended: forActive(async () => {
    clearPlaybackPosition()
    store.status = 'paused'
    store.time = 0
    await step(1)
  }),
  error: forActive(() => {
    store.status = 'failed'
  }),
  loadedmetadata: forActive((media) => {
    if (store.time) media.currentTime = store.time
  }),
  pause: forActive((media) => {
    if (media.ended || media.error) return

    store.status = 'paused'
    writePosition()
  }),
  playing: forActive(() => {
    store.status = 'playing'
  }),
  timeupdate: forActive((media) => {
    // Until the metadata is there, the element reports 0 instead of where it will start.
    if (media.readyState < media.HAVE_METADATA || media.seeking) return

    store.time = media.currentTime

    if (Date.now() - positionWrittenAt > POSITION_WRITE_INTERVAL_MS)
      writePosition()
  }),
  waiting: forActive((media) => {
    if (!media.paused) store.status = 'loading'
  }),
}

// The video never moves in the document, as that would interrupt it. It is laid over whichever box it belongs in.
const stageName = computed<VideoStage | undefined>(() =>
  store.mix && store.mode === 'video'
    ? (['full', 'page', 'dock'] as const).find((name) => store.stages[name])
    : undefined,
)
const stageElement = computed(
  () => stageName.value && store.stages[stageName.value],
)
const stageRect = ref<Record<'height' | 'left' | 'top' | 'width', string>>()
// The dock is too small for the warning, so its cover stays until the warning was read elsewhere.
const isVideoShown = computed(
  () =>
    !!stageRect.value &&
    store.isLoaded &&
    (store.isRevealed || stageName.value !== 'dock'),
)
const updateStageRect = () => {
  const rect = stageElement.value?.getBoundingClientRect()
  const isFixed = stageName.value === 'dock'

  stageRect.value = rect?.width
    ? {
        height: `${rect.height}px`,
        left: `${rect.left + (isFixed ? 0 : window.scrollX)}px`,
        top: `${rect.top + (isFixed ? 0 : window.scrollY)}px`,
        width: `${rect.width}px`,
      }
    : undefined
}

watch(stageElement, updateStageRect, { flush: 'post' })
useResizeObserver(stageElement, updateStageRect)
onMounted(() => {
  useResizeObserver(document.body, updateStageRect)
})
useEventListener('resize', updateStageRect)

// The expanded player was opened from the dock, so the focus goes back there.
const dock = useTemplateRef('dock')
watch(
  () => store.isExpanded,
  (isExpanded) => {
    if (!isExpanded)
      (dock.value?.$el as HTMLElement | undefined)
        ?.querySelector('button')
        ?.focus({ preventScroll: true })
  },
  { flush: 'post' },
)

// restoring
onMounted(() => {
  watch(mixes, restore, { immediate: true })
})

// leaving
useEventListener('pagehide', writePosition)
useEventListener('beforeunload', (event: BeforeUnloadEvent) => {
  if (store.isPlaying) event.preventDefault()
})

// keyboard
useEventListener('keydown', (event: KeyboardEvent) => {
  if (
    !store.mix ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    (event.target instanceof Element &&
      event.target.closest(
        'input, textarea, select, button, a, [contenteditable="true"]',
      ))
  )
    return

  if (event.key === ' ') {
    event.preventDefault()
    toggle()
  } else if (event.key === 'ArrowLeft') seek(store.time - 5)
  else if (event.key === 'ArrowRight') seek(store.time + 5)
})

// lock screen and media keys
onMounted(() => {
  if (!('mediaSession' in navigator)) return

  const { mediaSession } = navigator
  const handlers: Partial<
    Record<MediaSessionAction, MediaSessionActionHandler>
  > = {
    nexttrack: () => step(1),
    pause,
    play: () => {
      if (!store.isPlaying) toggle()
    },
    previoustrack: () => step(-1),
    seekto: ({ seekTime }) => {
      if (seekTime !== undefined) seek(seekTime)
    },
  }

  for (const [action, handler] of Object.entries(handlers)) {
    try {
      mediaSession.setActionHandler(action as MediaSessionAction, handler)
    } catch {
      // This browser doesn't know the action.
    }
  }

  watch(
    () => store.mix,
    (mix) => {
      mediaSession.metadata = mix
        ? new MediaMetadata({
            album: mix.collection,
            artist: SITE_NAME,
            artwork: mix.image ? [{ src: mix.image }] : [],
            title: mix.title,
          })
        : null
    },
    { immediate: true },
  )
  watch(
    () => store.isPlaying,
    (isPlaying) => {
      mediaSession.playbackState = isPlaying ? 'playing' : 'paused'
    },
  )
})
</script>
