<template>
  <li :id="event.id" class="scroll-mt-20 md:scroll-mt-26">
    <button
      :aria-controls="detailsId"
      :aria-expanded="isOpen"
      class="group border-line grid w-full grid-cols-[3.75rem_minmax(0,1fr)_auto] items-center gap-3 border-t py-4 text-left md:grid-cols-[6rem_minmax(0,1fr)_auto] md:gap-5"
      type="button"
      @click="emit('toggle')"
    >
      <span>
        <span
          class="font-display text-[2.875rem] leading-[0.9] md:text-[3.5rem]"
        >
          {{ event.dayOfMonth }}
        </span>
        {{ ' ' }}
        <span class="small text-mute max-md:block">{{ event.month }}</span>
      </span>
      <span>
        <span
          class="title-4 block wrap-break-word group-hover:underline group-hover:decoration-3 group-hover:underline-offset-4"
        >
          {{ getEventPlace(event) }}
        </span>
        <span v-if="info" class="small text-mute">{{ info }}</span>
      </span>
      <CrIcon class="size-5.5" name="down" />
    </button>
    <div
      v-show="isOpen"
      :id="detailsId"
      class="grid grid-cols-1 items-start gap-6 pb-7 md:pl-29"
      :class="{ 'md:grid-cols-[minmax(0,1fr)_18.75rem]': event.image }"
    >
      <div>
        <ul>
          <li
            v-for="set in sets"
            :key="set.gig.id"
            class="border-line flex min-h-16 flex-wrap items-center justify-between gap-4 border-t py-2.5"
          >
            <span>{{ set.label }}</span>
            <CrButton
              v-if="set.gig.mix"
              size="small"
              @click="listen(set.gig.mix)"
            >
              <CrIcon
                class="size-4"
                :name="isPlaying(set.gig.mix) ? 'pause' : 'play'"
              />
              {{ isPlaying(set.gig.mix) ? t('pause') : t('listen') }}
            </CrButton>
          </li>
        </ul>
        <a
          v-if="event.url"
          class="link"
          :href="event.url"
          rel="noopener"
          target="_blank"
        >
          {{ t('website') }}
        </a>
      </div>
      <div v-if="event.image" class="h-60 md:h-75">
        <img
          alt=""
          class="photo"
          height="600"
          loading="lazy"
          :src="event.image"
          width="600"
        />
      </div>
    </div>
  </li>
</template>

<script setup lang="ts">
const { event, mixes } = defineProps<{
  event: EventItem
  isOpen?: boolean
  /** All mixes, to queue those of the same collection. */
  mixes: MixItem[]
}>()
const emit = defineEmits<{ toggle: [] }>()

const { locale, t } = useI18n()
const store = usePlayerStore()
const { isCurrent, toggle } = usePlayer()

const detailsId = computed(() => `${event.id}-details`)
const info = computed(() =>
  [
    event.title !== event.venue && event.title,
    event.gigs.length > 1 && t('sets', { count: event.gigs.length }),
  ]
    .filter(Boolean)
    .join(' · '),
)
const sets = computed(() =>
  event.gigs.map((gig) => {
    const day = new Intl.DateTimeFormat(getDateLocale(locale.value), {
      day: 'numeric',
      month: 'long',
      timeZone: 'Europe/Berlin',
    }).format(gig.start)
    const { end, start } = gig.time

    return {
      gig,
      label: `${day}, ${end ? t('timeRange', { end, start }) : t('timeStart', { start })}`,
    }
  }),
)

const isPlaying = (mix: MixItem) => isCurrent(mix) && store.isPlaying
const listen = (mix: MixItem) =>
  toggle(
    mix,
    isCurrent(mix)
      ? {}
      : {
          mode: mix.videos.length ? 'video' : 'audio',
          queue: mixes.filter(
            ({ collection }) => collection === mix.collection,
          ),
        },
  )
</script>

<i18n lang="yaml">
de:
  listen: Die Nacht nachhören
  sets: '{count} Sets'
  timeRange: '{start} bis {end} Uhr'
  timeStart: '{start} Uhr'
  website: Website zum Event
en:
  listen: Listen to this night
  sets: '{count} sets'
  timeRange: '{start} to {end}'
  timeStart: '{start}'
  website: Event website
</i18n>
