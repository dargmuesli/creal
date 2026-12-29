<template>
  <section id="listen" class="py-16 max-md:scroll-mt-2 md:py-30">
    <div class="site-width">
      <div class="mb-8 flex items-end justify-between gap-6">
        <h2 class="title-2">{{ t('title') }}</h2>
        <CrButton class="max-md:hidden" :to="localePath({ path: '/mixes' })">
          {{ t('all') }}
        </CrButton>
      </div>
      <CrListError
        v-if="hasError"
        :message="t('failed')"
        @retry="emit('retry')"
      />
      <template v-else>
        <div class="max-md:-mx-5">
          <CrMixVideo v-if="featured" :mix="featured" :queue="own" />
          <div v-else class="bg-raised aspect-video" />
        </div>
        <div
          class="mt-7 flex min-h-14 flex-col gap-6 md:flex-row md:items-center md:justify-between"
        >
          <template v-if="featured">
            <div>
              <h3 class="title-3">
                <NuxtLink
                  class="hover-line"
                  :to="localePath({ path: featured.path })"
                  @click="store.isExpanded = false"
                >
                  {{ featured.title }}
                </NuxtLink>
              </h3>
              <p class="text-mute mt-2">{{ credit }}</p>
            </div>
            <CrButton v-if="featured.videos.length" @click="toggleAudio">
              <CrIcon class="size-4.5" :name="isAudio ? 'pause' : 'play'" />
              {{ isAudio ? t('pauseAudio') : t('audioOnly') }}
            </CrButton>
          </template>
        </div>
        <div class="mt-10 grid min-h-20 lg:grid-cols-3 lg:gap-6">
          <CrMixRow
            v-for="mix in more"
            :key="mix.fileName"
            :mix="mix"
            :queue="own"
          />
        </div>
      </template>
      <CrButton
        class="mt-6 w-full md:hidden"
        :to="localePath({ path: '/mixes' })"
      >
        {{ t('all') }}
      </CrButton>
    </div>
  </section>
</template>

<script setup lang="ts">
const { hasError, mixes } = defineProps<{
  hasError: boolean
  mixes: MixItem[]
}>()
const emit = defineEmits<{ retry: [] }>()

const localePath = useLocalePath()
const store = usePlayerStore()
const { isCurrent, toggle } = usePlayer()
const { t } = useI18n()

const own = computed(() => mixes.filter(({ isOwn }) => isOwn))
const featured = computed(() =>
  mixes.find(({ fileName }) => fileName === FEATURED_MIX),
)
// Bounce, Future House and Trap Mix
const more = computed(() =>
  ['2026-06-16', '2018-07-01', '2022-05-20']
    .map((day) => own.value.find(({ fileName }) => fileName.startsWith(day)))
    .filter((mix) => !!mix),
)
const credit = computed(() => {
  const mix = featured.value

  if (!mix) return

  const facts = [
    'Karlsruhe',
    mix.date,
    mix.duration && formatDuration(mix.duration),
  ]
    .filter(Boolean)
    .join(', ')

  return [
    `${facts}.`,
    mix.videos.length ? `${t('credit')}. ${t('flashing')}` : t('credit'),
  ].join(' ')
})
const isAudio = computed(
  () =>
    !!featured.value && isCurrent(featured.value, 'audio') && store.isPlaying,
)
const toggleAudio = () =>
  toggle(featured.value, { mode: 'audio', queue: own.value })
</script>

<i18n lang="yaml">
de:
  all: Alle Mixe
  audioOnly: Nur Audio
  credit: Visuals von Dalini, Video von LoungeControl
  failed: Die Mixe konnten nicht geladen werden.
  flashing: Enthält Lichtblitze.
  pauseAudio: Audio pausieren
  title: Reinhören
en:
  all: All mixes
  audioOnly: Audio only
  credit: Visuals by Dalini, video by LoungeControl
  failed: The mixes didn’t load.
  flashing: Contains flashing lights.
  pauseAudio: Pause audio
  title: Listen
</i18n>
