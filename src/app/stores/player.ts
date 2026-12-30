import type {
  PlayerMode,
  PlayerStatus,
  TrackListItem,
} from '#shared/types/player'
import { defineStore } from 'pinia'

/** Where the video can be shown, in ascending priority. */
export type VideoStage = 'dock' | 'page' | 'full'

/** The player's state. `usePlayer()` is what changes it. */
export const usePlayerStore = defineStore('player', () => {
  const duration = ref(0)
  const isExpanded = ref(false)
  /** Whether the video may be seen, which the strobe warning decides. */
  const isRevealed = ref(false)
  /** Whether the strobe warning is in view, which nothing may cover. */
  const isWarning = ref(false)
  const mix = shallowRef<MixItem>()
  const mode = ref<PlayerMode>('audio')
  const queue = shallowRef<MixItem[]>([])
  const status = ref<PlayerStatus>('idle')
  const time = ref(0)
  const tracklist = shallowRef<TrackListItem[]>([])

  // The media elements live in CrPlayer, so they survive navigation.
  const audioElement = shallowRef<HTMLMediaElement>()
  const videoElement = shallowRef<HTMLMediaElement>()
  const stages = shallowReactive<Partial<Record<VideoStage, HTMLElement>>>({})

  /** After a reload nothing is loaded until the visitor continues, so a video has no picture yet. */
  const isLoaded = computed(() => !['blocked', 'idle'].includes(status.value))
  const isPlaying = computed(() =>
    ['loading', 'playing'].includes(status.value),
  )
  const song = computed(
    () => tracklist.value[getSongIndex(tracklist.value, time.value)],
  )

  return {
    audioElement,
    duration,
    isExpanded,
    isLoaded,
    isPlaying,
    isRevealed,
    isWarning,
    mix,
    mode,
    queue,
    song,
    stages,
    status,
    time,
    tracklist,
    videoElement,
  }
})
