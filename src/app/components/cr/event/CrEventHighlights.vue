<template>
  <ul
    class="grid grid-cols-2 gap-x-3 gap-y-7 md:gap-x-6 md:gap-y-12 lg:grid-cols-4"
  >
    <li
      v-for="item in items"
      :key="item.id"
      :class="{ 'col-span-2 lg:row-span-2': item.isLarge }"
    >
      <NuxtLink
        class="group flex h-full flex-col"
        :to="
          localePath({
            path: '/events',
            query: { city: item.city },
            hash: `#${item.id}`,
          })
        "
      >
        <span
          class="relative block overflow-hidden"
          :class="
            item.isLarge
              ? 'h-65 md:h-115 lg:h-auto lg:flex-1'
              : 'h-56.5 md:h-85 lg:h-95'
          "
        >
          <img
            :alt="item.alt"
            class="photo photo-settle absolute inset-0 transition-transform duration-500 motion-safe:group-hover:scale-104"
            :class="{ 'object-[21%_45%]': item.isLarge }"
            height="900"
            loading="lazy"
            :src="item.photo"
            width="1200"
          />
        </span>
        <span
          class="font-display mt-3.5 block text-4xl leading-none group-hover:underline group-hover:decoration-3 group-hover:underline-offset-4 md:text-5xl"
        >
          {{ item.city }}
        </span>
        <span class="small text-mute mt-1.25 block">
          {{ item.venue }}
          <span class="whitespace-nowrap">{{ item.date }}</span>
        </span>
        <span v-if="hasText" class="small mt-1.25 block">{{ item.text }}</span>
      </NuxtLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
const { events, hasText = false } = defineProps<{
  events: EventItem[]
  hasText?: boolean
}>()

const localePath = useLocalePath()
const now = useNow()
const { t } = useI18n()

// Static, so the highlights stand even if the events failed to load.
const texts = computed(() => ({
  berlin: {
    alt: t('berlinAlt'),
    city: t('berlin'),
    date: t('berlinDate'),
    text: t('berlinText'),
    venue: t('berlinVenue'),
  },
  cologne: {
    alt: t('cologneAlt'),
    city: t('cologne'),
    date: t('cologneDate'),
    text: t('cologneText'),
    venue: t('cologneVenue'),
  },
  hamburg: {
    alt: t('hamburgAlt'),
    city: t('hamburg'),
    date: t('hamburgDate'),
    text: t('hamburgText'),
    venue: t('hamburgVenue'),
  },
  karlsruhe: {
    alt: t('karlsruheAlt'),
    city: t('karlsruhe'),
    date: t('karlsruheDate'),
    text: t('karlsruheText'),
    venue: t('karlsruheVenue'),
  },
  potsdam: {
    alt: t('potsdamAlt'),
    city: t('potsdam'),
    date: t('potsdamDate'),
    text: t('potsdamText'),
    venue: t('potsdamVenue'),
  },
}))
const items = computed(() =>
  HIGHLIGHTS.filter(({ id }) => {
    const event = events.find((event) => event.id === id)

    return !event || getEventStatus(event, now.value) === 'past'
  }).map((highlight) => ({
    isLarge: false,
    ...highlight,
    ...texts.value[highlight.key],
  })),
)
</script>

<i18n lang="yaml">
de:
  berlin: Berlin
  berlinAlt: Eine Hand am Deck vor einer dicht gedrängten Menge
  berlinDate: 3. Oktober 2018
  berlinText: GMF Special am Tag der Deutschen Einheit.
  berlinVenue: Süss. War Gestern,
  cologne: Köln
  cologneAlt: Posterporträt von cReal im Profil mit Cap und Kopfhörern
  cologneDate: 23. Juni 2023
  cologneText: Das Set am Freitagabend.
  cologneVenue: KinkZ,
  hamburg: Hamburg
  hamburgAlt: cReal über das Pult gebeugt, verschwommen im Licht
  hamburgDate: 27. Dezember 2026
  hamburgText: 40. Chaos Communication Congress.
  hamburgVenue: Messe,
  karlsruhe: Karlsruhe
  karlsruheAlt: cReal auf der Bühne zwischen zwei Lichtröhren, davor das Publikum
  karlsruheDate: Juni 2023
  karlsruheText: Zwei Sets auf der Gulaschprogrammiernacht.
  karlsruheVenue: HfG,
  potsdam: Potsdam
  potsdamAlt: Blick über die Decks auf eine volle Tanzfläche
  potsdamDate: 18. September 2025
  potsdamText: Festivalabend der Tagung INFORMATIK 2025.
  potsdamVenue: Siggi,
en:
  berlin: Berlin
  berlinAlt: A hand on the deck in front of a packed crowd
  berlinDate: 3 October 2018
  berlinText: GMF Special on the Day of German Unity.
  berlinVenue: Süss. War Gestern,
  cologne: Cologne
  cologneAlt: Poster portrait of cReal in profile with cap and headphones
  cologneDate: 23 June 2023
  cologneText: The Friday night set.
  cologneVenue: KinkZ,
  hamburg: Hamburg
  hamburgAlt: cReal leaning into the booth, blurred by the lights
  hamburgDate: 27 December 2026
  hamburgText: 40th Chaos Communication Congress.
  hamburgVenue: Messe,
  karlsruhe: Karlsruhe
  karlsruheAlt: cReal on stage between two light tubes, crowd in front
  karlsruheDate: June 2023
  karlsruheText: Two sets at the Gulaschprogrammiernacht.
  karlsruheVenue: HfG,
  potsdam: Potsdam
  potsdamAlt: View over the decks onto a full floor
  potsdamDate: 18 September 2025
  potsdamText: Festival night of the INFORMATIK 2025 conference.
  potsdamVenue: Siggi,
</i18n>
