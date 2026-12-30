<template>
  <div class="site-width pt-10 pb-16 md:pt-16 md:pb-30">
    <NuxtLink class="link" :to="localePath({ path: SETS_PATH })">
      {{ t('allMixes') }}
    </NuxtLink>
    <template v-if="mixesError">
      <h1 class="title-1 mt-3 mb-10">{{ t('mix') }}</h1>
      <CrListError :message="t('mixesFailed')" @retry="retry" />
    </template>
    <template v-else-if="mix">
      <h1 class="title-1 mt-3 mb-10">{{ mix.title }}</h1>
      <div class="grid items-start gap-10 lg:grid-cols-[7fr_5fr] lg:gap-15">
        <div class="min-w-0">
          <div v-if="hasVideo" class="max-md:-mx-5">
            <CrMixVideo :mix="mix" :queue="queue" />
          </div>
          <CrPlayerCover v-else class="aspect-video" :mix="mix" />
          <div class="mt-6 flex flex-wrap items-center gap-3">
            <CrButton variant="creal" @click="togglePlayback">
              <CrIcon class="size-4.5" :name="isPlaying ? 'pause' : 'play'" />
              {{ isPlaying ? tGlobal('pause') : tGlobal('play') }}
            </CrButton>
            <CrButton
              :aria-expanded="isShareOpen"
              @click="isShareOpen = !isShareOpen"
            >
              {{ t('share') }}
            </CrButton>
            <button class="link md:ml-2" type="button" @click="download(mix)">
              {{ t('download', { size: formatMegabytes(mix.fileSize) }) }}
            </button>
          </div>
          <div
            v-if="isShareOpen"
            class="border-line mt-4 flex flex-wrap items-center gap-3 border-2 p-5"
          >
            <b class="basis-full">{{ t('shareTitle') }}</b>
            <CrButton size="small" @click="shareFrom()">
              {{ t('fromStart') }}
            </CrButton>
            <CrButton
              v-if="shareTime"
              size="small"
              @click="shareFrom(shareTime)"
            >
              {{ t('fromTime', { time: formatDuration(shareTime) }) }}
            </CrButton>
          </div>
        </div>
        <dl class="min-w-0">
          <div
            v-for="fact in facts"
            :key="fact.label"
            class="border-line border-t py-3.5"
          >
            <dt class="small text-mute">{{ fact.label }}</dt>
            <dd>
              <NuxtLink v-if="fact.to" class="link py-0.5!" :to="fact.to">
                {{ fact.value }}
              </NuxtLink>
              <template v-else>{{ fact.value }}</template>
            </dd>
          </div>
        </dl>
      </div>
      <template v-if="tracklist.length">
        <h2 class="title-2 mt-20 mb-3">{{ t('tracklist') }}</h2>
        <p class="text-mute mb-6">{{ t('tracklistHint') }}</p>
        <CrTracklist
          :time="isCurrent(mix) ? store.time : undefined"
          :tracklist="tracklist"
          @jump="jump"
        />
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const route = useRoute()
const { t } = useI18n()
const { t: tGlobal } = useI18n({ useScope: 'global' })
const store = usePlayerStore()
const { download, isCurrent, play, seek, share, toggle } = usePlayer()
const { mixes, mixesError, mixesRefresh } = await useCatalog()

const path = [route.params.path].flat().filter(Boolean).join('/')

const [collection = '', fileName = ''] = path.split('/')
const newName = RENAMED_MIXES[fileName]

if (newName)
  await navigateTo(
    localePath({
      path: getTrackPath(collection, newName),
      query: route.query,
    }),
    { redirectCode: 301 },
  )

const mix = computed(() =>
  mixes.value.find(
    ({ collection, fileName }) => `${collection}/${fileName}` === path,
  ),
)

/** Redirects or fails if the loaded list has no mix at this address. */
const checkAddress = async () => {
  if (mixesError.value || mix.value) return

  if (mixes.value.some(({ collection }) => collection === path))
    await navigateTo(localePath({ path: SETS_PATH }), { redirectCode: 301 })
  else throw createError({ fatal: true, status: 404 })
}

// The list loads lazily on client navigation. `defer` waits for that request.
if (!mixes.value.length && !mixesError.value)
  await mixesRefresh({ dedupe: 'defer' })
await checkAddress()

const { data: tracklist, refresh: tracklistRefresh } = await useAsyncData(
  `tracklist-${path}`,
  async () => (mix.value ? await fetchTracklist(mix.value) : []),
  { default: () => [], lazy: import.meta.client },
)

const retry = async () => {
  await mixesRefresh()
  await checkAddress()
  await tracklistRefresh()
}

const hasVideo = computed(() => !!mix.value?.videos.length)
const queue = computed(() =>
  mixes.value.filter(({ collection }) => collection === mix.value?.collection),
)

// playback
const isPlaying = computed(() => isCurrent(mix.value) && store.isPlaying)

// A shared link can name where to start, which the first play does, whichever button starts it.
let startAt = isPlaying.value ? 0 : Number(route.query.t) || 0
watch(isPlaying, (value) => {
  if (!value || !startAt) return

  seek(startAt)
  startAt = 0
})

const togglePlayback = () => {
  if (!mix.value) return

  toggle(mix.value, {
    ...(!isCurrent(mix.value) && hasVideo.value ? { mode: 'video' } : {}),
    queue: queue.value,
  })
}
const jump = (time: number) => {
  if (!mix.value) return

  startAt = 0

  if (isCurrent(mix.value, 'audio')) {
    seek(time)
    if (!store.isPlaying) toggle()
  } else {
    play(mix.value, { queue: queue.value, time })
  }
}

// sharing
const isShareOpen = ref(false)
const shareTime = computed(() =>
  isCurrent(mix.value) ? Math.floor(store.time) : 0,
)
const shareFrom = async (time?: number) => {
  if (!mix.value) return

  isShareOpen.value = false
  await share(mix.value, time)
}

// facts
const place = computed(() => mix.value?.event && getEventPlace(mix.value.event))
const facts = computed(() => {
  const { date, duration, event, sound, videoBy, visualsBy } = mix.value ?? {}

  return [
    { label: t('sound'), value: sound },
    { label: t('length'), value: duration && formatDuration(duration) },
    { label: t('date'), value: date },
    {
      label: t('recordedAt'),
      to: event && localePath({ hash: `#${event.id}`, path: '/events' }),
      value: place.value,
    },
    { label: t('visuals'), value: visualsBy },
    { label: t('video'), value: videoBy },
    { label: t('note'), value: hasVideo.value && t('flashing') },
  ].filter(({ value }) => value)
})

// head
const formatIsoDuration = (seconds: number) => {
  const total = Math.round(seconds)

  return `PT${Math.floor(total / 3600)}H${Math.floor(total / 60) % 60}M${total % 60}S`
}

if (mix.value) {
  const { date, duration, sound, title } = mix.value
  const day = getMixDay(mix.value)

  useCrealHeadDefault({
    description: [sound, date, place.value].filter(Boolean).join(' · '),
    title,
  })
  useSchemaOrg([
    {
      '@type': 'MusicRecording',
      byArtist: { '@type': 'Person', name: 'cReal' },
      ...(day ? { datePublished: day } : {}),
      ...(duration ? { duration: formatIsoDuration(duration) } : {}),
      name: title,
    },
  ])
} else {
  useCrealHeadDefault({ title: t('mix') })
}
</script>

<i18n lang="yaml">
de:
  allMixes: Alle Sets
  date: Datum
  download: Herunterladen, {size}
  flashing: Das Video enthält Stroboskopeffekte.
  fromStart: Von Anfang an
  fromTime: Ab {time}
  length: Länge
  mix: Set
  mixesFailed: Die Sets konnten nicht geladen werden.
  note: Hinweis
  recordedAt: Aufgenommen in
  share: Teilen
  shareTitle: Dieses Set teilen
  sound: Sound
  tracklist: Tracklist
  tracklistHint: Tippe auf einen Track, um dorthin zu springen.
  video: Video
  visuals: Visuals
en:
  allMixes: All sets
  date: Date
  download: Download, {size}
  flashing: The video contains flashing lights.
  fromStart: From the start
  fromTime: From {time}
  length: Length
  mix: Set
  mixesFailed: The sets didn’t load.
  note: Note
  recordedAt: Recorded at
  share: Share
  shareTitle: Share this set
  sound: Sound
  tracklist: Tracklist
  tracklistHint: Tap a song to jump to it.
  video: Video
  visuals: Visuals
</i18n>
