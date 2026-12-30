import type { PlayerMode, TrackListItem } from '#shared/types/player'

const getSignedUrl = (key: string) =>
  $fetch<string>('/api/player/signed-url', { query: { key } })

const getMixKey = ({ collection, fileName }: MixItem) =>
  `${PLAYER_PREFIX}${collection}/${fileName}`

export const fetchTracklist = async (mix: MixItem) => {
  if (!mix.hasTracklist) return []

  const meta = await $fetch<string | { tracklist?: TrackListItem[] }>(
    '/api/player/get-object',
    { query: { key: `${getMixKey(mix)}.json` } },
  )

  return (
    (typeof meta === 'string'
      ? (JSON.parse(meta) as { tracklist?: TrackListItem[] })
      : meta
    ).tracklist ?? []
  )
}

// Two files per video exist, as plain files don't adapt to the connection.
const getVideoKey = (mix: MixItem) => {
  const [large, small = large] = mix.videos
  const isSmallEnough = window.innerWidth * window.devicePixelRatio <= 1280
  const isSavingData = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection?.saveData

  return (isSmallEnough || isSavingData ? small : large)?.key
}

// What the media element currently holds. Client only, like all playback.
let loaded: { mix: MixItem; mode: PlayerMode } | undefined
let requestId = 0

export const usePlayer = () => {
  const store = usePlayerStore()
  const { t } = useI18n({ useScope: 'global' })
  const localePath = useLocalePath()
  const { copy } = useCopy()
  const alertError = useAlertError()
  const { gtag } = useGtag()

  const getMedia = () =>
    store.mode === 'video' ? store.videoElement : store.audioElement
  const isLoaded = () =>
    !!loaded && loaded.mode === store.mode && isSameMix(loaded.mix, store.mix)
  const isCurrent = (mix: MixItem | undefined, mode?: PlayerMode) =>
    isSameMix(mix, store.mix) && (!mode || store.mode === mode)

  // Without a source, late events of the previous mix can't be mistaken for the next one's.
  const unload = () => {
    loaded = undefined

    for (const media of [store.audioElement, store.videoElement]) {
      if (!media?.hasAttribute('src')) continue

      media.removeAttribute('src')
      media.load()
    }
  }
  const start = async () => {
    try {
      await getMedia()?.play()
    } catch (error) {
      if (!(error instanceof DOMException)) throw error

      // The media element's own error event covers all other failures.
      if (error.name === 'NotAllowedError') store.status = 'blocked'
    }
  }

  const play = async (
    mix: MixItem,
    options: { mode?: PlayerMode; queue?: MixItem[]; time?: number } = {},
  ) => {
    const id = ++requestId
    const mode =
      options.mode === 'video' && mix.videos.length ? 'video' : 'audio'
    const isOtherMix = !isSameMix(mix, store.mix)

    unload()
    if (isOtherMix) store.isRevealed = false
    store.mix = mix
    store.mode = mode
    store.status = 'loading'
    store.time = options.time ?? 0
    store.duration = mix.duration ?? 0
    if (options.queue) store.queue = options.queue

    if (isOtherMix || !store.tracklist.length) {
      store.tracklist = []
      fetchTracklist(mix)
        .then((tracklist) => {
          if (isSameMix(mix, store.mix)) store.tracklist = tracklist
        })
        .catch(() => {}) // the mix plays without its tracklist too
    }

    if (isOtherMix)
      gtag('event', mode === 'video' ? 'video_start' : 'mix_start', {
        mix: mix.fileName,
      })

    try {
      const url = await getSignedUrl(
        (mode === 'video' && getVideoKey(mix)) || `${getMixKey(mix)}.mp3`,
      )
      const media = getMedia()

      if (id !== requestId || !media) return

      media.src = url
      loaded = { mix, mode }
      await start()
    } catch {
      if (id === requestId) store.status = 'failed'
    }
  }
  const resume = async () => {
    if (!store.mix) return

    if (store.status === 'failed' || !isLoaded()) {
      await play(store.mix, { mode: store.mode, time: store.time })
    } else {
      await start()
    }
  }
  const pause = () => {
    // Drops a start that still waits for its address.
    if (!isLoaded()) requestId++

    getMedia()?.pause()
    store.status = isLoaded() ? 'paused' : 'idle'
  }
  /** Plays or pauses the given mix, by default the current one. */
  const toggle = async (
    mix: MixItem | undefined = store.mix,
    options: { mode?: PlayerMode; queue?: MixItem[] } = {},
  ) => {
    if (!mix) return

    if (!isCurrent(mix, options.mode)) {
      await play(mix, {
        ...options,
        time: isCurrent(mix) ? store.time : undefined,
      })
    } else if (store.isPlaying) {
      pause()
    } else {
      await resume()
    }
  }
  const seek = (time: number) => {
    const media = getMedia()

    store.time = Math.max(
      0,
      store.duration ? Math.min(time, store.duration) : time,
    )

    // Before the metadata is there, the time is applied by CrPlayer.
    if (media && isLoaded() && media.readyState >= media.HAVE_METADATA)
      media.currentTime = store.time
  }
  const step = async (delta: -1 | 1) => {
    const index = store.queue.findIndex((mix) => isSameMix(mix, store.mix))
    const next = store.queue[index + delta]

    if (index >= 0 && next) await play(next)
  }
  const switchMode = async (mode: PlayerMode) => {
    if (!store.mix || store.mode === mode) return

    if (store.isPlaying) {
      await play(store.mix, { mode, time: store.time })
    } else {
      store.mode = mode
      store.status = 'idle'
    }
  }
  const close = () => {
    requestId++
    unload()
    store.mix = undefined
    store.isExpanded = false
    store.status = 'idle'
    clearPlaybackPosition()
  }

  /** Brings back what played before a reload, without loading or playing it. */
  const restore = (mixes: MixItem[]) => {
    const saved = readSavedPlayback()

    if (!saved || store.mix) return

    const mix = mixes.find(({ path }) => path === saved.trackKey)

    if (!mix) return

    store.mix = mix
    store.mode = saved.mode === 'video' && mix.videos.length ? 'video' : 'audio'
    store.queue = mixes.filter(
      ({ collection }) => collection === mix.collection,
    )
    store.duration = mix.duration ?? 0
    store.time = saved.time
    store.status = 'blocked'
  }

  const download = async (mix: MixItem) => {
    try {
      const link = document.createElement('a')

      link.href = await getSignedUrl(`${getMixKey(mix)}.mp3`)
      link.download = `${mix.fileName}.mp3`
      link.click()
    } catch (error) {
      alertError({
        ...(error instanceof Error ? { error } : {}),
        messageI18n: t('mixLoadError'),
      })
    }
  }
  const share = async (mix: MixItem, time?: number) => {
    const query = time ? `?t=${Math.floor(time)}` : ''
    const url = window.location.origin + localePath({ path: mix.path }) + query

    if (navigator.share) {
      // Closing the dialog rejects, which is no error.
      await navigator
        .share({ title: `${mix.title}, ${SITE_NAME}`, url })
        .catch(() => {})
      return
    }

    await copy(url)
    toast.success(t('linkCopied'))
  }

  return {
    close,
    download,
    isCurrent,
    pause,
    play,
    restore,
    seek,
    share,
    step,
    switchMode,
    toggle,
  }
}
