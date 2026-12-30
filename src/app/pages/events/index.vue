<template>
  <div class="site-width pt-10 pb-16 md:pt-16 md:pb-30">
    <h1 class="title-1 mb-12">{{ t('title') }}</h1>
    <CrListError
      v-if="eventsError"
      :message="t('loadError')"
      @retry="eventsRefresh()"
    />
    <template v-else>
      <CrEventNext :events="events" />
      <CrEventHighlights
        v-if="!city"
        class="mb-16 md:mb-24"
        :events="events"
        has-text
      />
      <h2 class="title-2 mb-7">{{ t('all') }}</h2>
      <div
        ref="chips"
        :aria-label="t('filter')"
        class="mb-10 flex gap-2.5 max-md:-mx-5 max-md:overflow-x-auto max-md:px-5 max-md:py-1.5 md:flex-wrap"
        role="group"
      >
        <button
          v-for="chip in chipList"
          :key="chip.label"
          :aria-pressed="city === chip.city"
          class="h-11 shrink-0 border-2 px-4.5 text-base font-semibold"
          :class="
            city === chip.city
              ? 'border-paper bg-paper text-ink'
              : 'border-line hover:border-paper'
          "
          type="button"
          @click="setCity(chip.city)"
        >
          {{ chip.label }}
        </button>
      </div>
      <section
        v-for="group in years"
        :key="group.year"
        class="mb-11 grid grid-cols-1 gap-3 md:mb-14 md:grid-cols-[12.5rem_minmax(0,1fr)] md:items-start md:gap-6"
      >
        <h3 class="title-3">{{ group.year }}</h3>
        <ul>
          <CrEventRow
            v-for="event in group.events"
            :key="event.id"
            :event="event"
            :is-open="openId === event.id"
            :mixes="mixes"
            @toggle="openId = openId === event.id ? undefined : event.id"
          />
        </ul>
      </section>
    </template>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const now = useNow()
const { events, eventsError, eventsRefresh, mixes } = await useCatalog()

// filter
const cities = computed(() => [
  ...new Set(events.value.map(({ city }) => city).filter(Boolean)),
])
const city = computed(() =>
  cities.value.find((city) => city === route.query.city),
)
const chipList = computed(() => [
  { city: undefined, label: t('allCities') },
  ...cities.value.map((city) => ({ city, label: city })),
])
const chips = useTemplateRef('chips')
const setCity = async (value?: string) => {
  const getTop = () => chips.value!.getBoundingClientRect().top
  const top = getTop()

  await router.replace({ query: { ...route.query, city: value } })
  // The highlights come and go above the chips, and the router jumps to the top when a hash goes away.
  setTimeout(() =>
    window.scrollBy({ behavior: 'instant', top: getTop() - top }),
  )
}

// list
const listed = computed(() => {
  // The announced event has its own box above the list.
  const announced = getAnnouncedEvent(events.value, now.value)

  return events.value.filter(
    (event) =>
      event.id !== announced?.id && (!city.value || event.city === city.value),
  )
})
const years = computed(() =>
  [...new Set(listed.value.map(({ year }) => year))].map((year) => ({
    events: listed.value.filter((event) => event.year === year),
    year,
  })),
)

// accordion
const openId = ref<string>()
const openFromHash = async () => {
  const id = route.hash.slice(1)

  if (!listed.value.some((event) => event.id === id)) return

  openId.value = id
  await nextTick()
  document.getElementById(id)?.scrollIntoView()
}
// Not during setup, as the server does not know the hash.
onMounted(openFromHash)
watch(() => route.hash, openFromHash)

useCrealHeadDefault({ description: t('description'), title: t('title') })
useSchemaOrg(
  events.value
    .filter((event) => getEventStatus(event, now.value) !== 'past')
    .map((event) => ({
      '@id': `#/schema/event/${event.id}`,
      '@type': 'MusicEvent',
      endDate: event.gigs.at(-1)!.end.toISOString(),
      location: { '@type': 'Place', name: getEventPlace(event) },
      name: event.title ?? `cReal, ${getEventPlace(event)}`,
      performer: { '@type': 'Person', name: 'cReal' },
      startDate: event.gigs[0]!.start.toISOString(),
    })),
)
</script>

<i18n lang="yaml">
de:
  all: Alle Events
  allCities: Alle
  description: Wo DJ cReal gespielt hat und als Nächstes spielt, mit Aufnahmen und Fotos der Nächte.
  filter: Nach Stadt filtern
  loadError: Die Events konnten nicht geladen werden.
  title: Events
en:
  all: All events
  allCities: All
  description: Where DJ cReal has played and plays next, with recordings and photos of the nights.
  filter: Filter by city
  loadError: The events didn’t load.
  title: Events
</i18n>
