<template>
  <section
    class="bg-ink relative overflow-hidden md:h-205"
    :class="cookieControl.isConsentGiven.value ? 'h-186' : 'h-150'"
  >
    <picture>
      <source
        height="912"
        media="(min-width: 768px)"
        srcset="/assets/static/images/home/hero.webp"
        width="1600"
      />
      <img
        :alt="t('imageAlt')"
        class="photo cr-hero-zoom absolute inset-0 object-top md:object-[50%_20%]"
        :class="{ 'cr-hero-zoom-paused': isZoomPaused }"
        fetchpriority="high"
        height="1316"
        loading="eager"
        src="/assets/static/images/home/hero-portrait.webp"
        width="700"
      />
    </picture>
    <div
      class="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_24%,transparent_62%)] md:bg-[linear-gradient(to_top,var(--color-ink)_7%,transparent_58%),linear-gradient(to_right,rgb(11_11_11/55%),transparent_46%)]"
    />
    <div class="absolute inset-x-0 bottom-3 md:bottom-9">
      <div class="site-width lg:flex lg:items-end lg:justify-between lg:gap-6">
        <div>
          <NuxtLink
            v-if="event && gig"
            class="mb-4 inline-flex items-center gap-3.5 py-2 font-semibold md:mb-7 md:text-xl"
            :to="localePath({ path: '/events' })"
          >
            <i
              class="border-creal size-3.5 shrink-0 rounded-full border-3"
              :class="{ 'bg-creal motion-safe:animate-pulse': isLive }"
            />
            {{ announcement }}
          </NuxtLink>
          <h1
            class="font-display -ml-0.75 text-[10.5rem] leading-[0.8] md:-ml-1.5 md:text-[20.625rem]"
          >
            {{ t('name') }}
          </h1>
          <p
            class="mt-6 mb-5.5 max-w-140 text-xl leading-[1.4] font-medium text-balance md:text-2xl"
          >
            {{ t('tagline') }}
          </p>
          <div class="grid grid-cols-2 gap-3 md:flex md:gap-4">
            <CrButton
              class="max-md:px-2.5!"
              :to="featured ? undefined : localePath({ path: '/mixes' })"
              variant="creal"
              @click="listen"
            >
              <CrIcon class="size-4.5" :name="isPlaying ? 'pause' : 'play'" />
              {{ isPlaying ? t('pause') : t('listen') }}
            </CrButton>
            <CrButton
              class="max-md:px-2.5!"
              :to="localePath({ path: '/contact' })"
            >
              {{ t('book') }}
            </CrButton>
          </div>
        </div>
        <div
          class="flex min-h-14 items-center justify-between gap-4 max-md:-mr-3"
        >
          <span class="small max-md:text-sm">{{ t('caption') }}</span>
          <CrIconButton
            class="motion-reduce:hidden"
            :icon="isZoomPaused ? 'play' : 'pause'"
            :label="isZoomPaused ? t('zoomPlay') : t('zoomPause')"
            @click="isZoomPaused = !isZoomPaused"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { usePreferredReducedMotion } from '@vueuse/core'

const { events, mixes } = defineProps<{
  events: EventItem[]
  mixes: MixItem[]
}>()

const cookieControl = useCookieControl()
const localePath = useLocalePath()
const now = useNow()
const reducedMotion = usePreferredReducedMotion()
const store = usePlayerStore()
const { isCurrent, toggle } = usePlayer()
const { locale, t } = useI18n()

const isZoomPaused = ref(false)

// announcement
const event = computed(() => getAnnouncedEvent(events, now.value))
const gig = computed(() => event.value && getNextGig(event.value, now.value))
const isLive = computed(
  () => !!event.value && getEventStatus(event.value, now.value) === 'live',
)
const announcement = computed(() => {
  if (!event.value || !gig.value) return

  const place = getEventPlace(event.value)

  if (isLive.value) return t('liveNow', { place })

  const date = new Intl.DateTimeFormat(getDateLocale(locale.value), {
    day: 'numeric',
    month: 'long',
    timeZone: 'Europe/Berlin',
  }).format(gig.value.start)

  return [date, t('timeStart', { start: gig.value.time.start }), place].join(
    ', ',
  )
})

// featured mix
const featured = computed(() =>
  mixes.find(({ fileName }) => fileName === FEATURED_MIX),
)
const isPlaying = computed(
  () => isCurrent(featured.value) && !!featured.value && store.isPlaying,
)
const listen = async () => {
  const mix = featured.value

  if (!mix) return

  const isStarting = !isPlaying.value
  const playing = isCurrent(mix)
    ? toggle(mix)
    : toggle(mix, {
        mode: mix.videos.length ? 'video' : 'audio',
        queue: mixes.filter(({ isOwn }) => isOwn),
      })

  if (isStarting)
    document.querySelector('#listen')?.scrollIntoView({
      behavior: reducedMotion.value === 'reduce' ? 'instant' : 'smooth',
    })

  await playing
}
</script>

<i18n lang="yaml">
de:
  book: cReal buchen
  caption: Frankfurt, Goethe-Universität, Juni 2023
  imageAlt: cReal mit erhobenem Arm hinter den Decks
  listen: Reinhören
  liveNow: 'Jetzt live: {place}'
  name: cReal
  tagline: DJ, vom Undergroundclub bis zur Hochzeit
  timeStart: '{start} Uhr'
  zoomPause: Hintergrundanimation anhalten
  zoomPlay: Hintergrundanimation starten
en:
  book: Book cReal
  caption: Frankfurt, Goethe University, June 2023
  imageAlt: cReal behind the decks with one arm raised
  listen: Listen
  liveNow: 'Live now: {place}'
  name: cReal
  tagline: DJ, from underground clubs to weddings
  timeStart: '{start}'
  zoomPause: Pause background animation
  zoomPlay: Play background animation
</i18n>

<!-- Keyframes can't be written as utilities. -->
<style>
/* stylelint-disable plugin/no-unsupported-browser-features -- without support, the photo stands still */
@media (prefers-reduced-motion: no-preference) {
  .cr-hero-zoom {
    animation: cr-hero-zoom 14s ease-in-out infinite alternate;
  }

  .cr-hero-zoom-paused {
    animation-play-state: paused;
  }
}

@keyframes cr-hero-zoom {
  to {
    transform: scale(1.07) translateY(-1%);
  }
}
</style>
