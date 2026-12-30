<template>
  <article
    v-if="event && gig"
    class="border-creal mb-9 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 border-2 p-5 md:mb-14 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-8 md:p-8"
  >
    <span class="font-display text-[6.5rem] leading-[0.8] md:text-[9.375rem]">
      {{ gig.day.slice(-2) }}
    </span>
    <div>
      <p class="small font-semibold">
        {{ isLive ? t('live') : t('nextDate') }}
      </p>
      <h2 class="title-3">{{ getEventPlace(event) }}</h2>
      <p class="small text-mute mt-1.5">{{ details }}</p>
    </div>
    <CrButton
      class="max-md:col-span-2"
      external
      :to="`/api/events/${event.id}/creal.ics?locale=${locale}`"
    >
      {{ t('addToCalendar') }}
    </CrButton>
  </article>
</template>

<script setup lang="ts">
const { events } = defineProps<{ events: EventItem[] }>()

const now = useNow()
const { locale, t } = useI18n()

const event = computed(() => getAnnouncedEvent(events, now.value))
const gig = computed(() => event.value && getNextGig(event.value, now.value))
const isLive = computed(
  () => !!event.value && getEventStatus(event.value, now.value) === 'live',
)
const details = computed(() => {
  if (!event.value || !gig.value) return

  const { end, start } = gig.value.time

  return [
    event.value.title,
    gig.value.date,
    end ? t('timeRange', { end, start }) : t('timeStart', { start }),
  ]
    .filter(Boolean)
    .join(', ')
})
</script>

<i18n lang="yaml">
de:
  addToCalendar: In den Kalender
  live: Jetzt live
  nextDate: Nächster Termin
  timeRange: '{start} bis {end} Uhr'
  timeStart: '{start} Uhr'
en:
  addToCalendar: Add to calendar
  live: Live now
  nextDate: Next date
  timeRange: '{start} to {end}'
  timeStart: '{start}'
</i18n>
