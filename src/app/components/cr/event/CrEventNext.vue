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
    <CrButton class="max-md:col-span-2" @click="addToCalendar">
      {{ t('addToCalendar') }}
    </CrButton>
  </article>
</template>

<script setup lang="ts">
const { events } = defineProps<{ events: EventItem[] }>()

const now = useNow()
const { t } = useI18n()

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

const toCalendarTime = (date: Date) =>
  date.toISOString().replace(/[-:]|\.\d{3}/g, '')
const escapeText = (text: string) =>
  text.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n')

const addToCalendar = () => {
  const { gigs, title, url } = event.value!
  const place = getEventPlace(event.value!)
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DJ cReal//Events//EN',
    ...gigs
      .filter(({ end }) => now.value < end)
      .flatMap(({ end, id, start }) => [
        'BEGIN:VEVENT',
        `UID:${id}@creal`,
        `DTSTAMP:${toCalendarTime(new Date())}`,
        `DTSTART:${toCalendarTime(start)}`,
        `DTEND:${toCalendarTime(end)}`,
        `SUMMARY:${escapeText(['cReal', title ?? place].join(', '))}`,
        `LOCATION:${escapeText(place)}`,
        ...(url ? [`URL:${url}`] : []),
        'END:VEVENT',
      ]),
    'END:VCALENDAR',
  ]
  const link = document.createElement('a')

  // eslint-disable-next-line compat/compat -- Opera Mini runs no client code
  link.href = URL.createObjectURL(
    new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/calendar' }),
  )
  link.download = `creal-${gig.value!.day}.ics`
  link.click()
  // eslint-disable-next-line compat/compat -- Opera Mini runs no client code
  URL.revokeObjectURL(link.href)
}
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
