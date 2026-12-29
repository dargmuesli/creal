<template>
  <section class="surface-paper py-16 md:py-30">
    <div class="site-width grid gap-8 md:grid-cols-2 md:gap-6">
      <div class="md:pr-[clamp(0px,5vw,4.5rem)]">
        <h2 class="title-2">{{ t('title') }}</h2>
        <p class="lead mt-6">{{ t('lead') }}</p>
        <ul class="border-line-light my-10 border-t">
          <li
            v-for="kind in kinds"
            :key="kind.occasion"
            class="border-line-light border-b"
          >
            <NuxtLink
              class="group block pt-4.5 pb-4"
              :to="
                localePath({
                  path: '/contact',
                  query: { occasion: kind.occasion },
                })
              "
            >
              <span
                class="font-display block text-[2.5rem] leading-[1.05] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-5"
              >
                {{ kind.title }}
              </span>
              <span class="small text-mute-dark">{{ kind.examples }}</span>
            </NuxtLink>
          </li>
        </ul>
        <CrButton :to="localePath({ path: '/contact' })" variant="ink">
          {{ t('request') }}
        </CrButton>
      </div>
      <div class="grid grid-cols-2 gap-x-3 gap-y-7 md:gap-x-6 md:gap-y-8">
        <figure
          v-for="(photo, index) in photos"
          :key="photo.src"
          class="flex flex-col"
          :class="{ 'max-md:col-span-2 md:row-span-2': !index }"
        >
          <span
            class="relative block overflow-hidden"
            :class="
              index ? 'h-42.25 md:h-60 lg:h-77.5' : 'h-100 md:h-auto md:flex-1'
            "
          >
            <img
              :alt="photo.alt"
              class="photo photo-settle absolute inset-0"
              :class="{ 'object-[50%_30%]': !index }"
              height="900"
              loading="lazy"
              :src="photo.src"
              width="1200"
            />
          </span>
          <figcaption class="mt-3.5">
            <span class="font-display block text-[2.5rem] leading-[0.95]">
              {{ photo.title }}
            </span>
            <span class="small text-mute-dark block">{{ photo.where }}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const { t } = useI18n()

const kinds = computed<
  { examples: string; occasion: Occasion; title: string }[]
>(() => [
  { examples: t('clubExamples'), occasion: 'club', title: t('club') },
  {
    examples: t('undergroundExamples'),
    occasion: 'underground',
    title: t('underground'),
  },
  { examples: t('privateExamples'), occasion: 'private', title: t('private') },
  { examples: t('companyExamples'), occasion: 'company', title: t('company') },
])
const photos = computed(() => [
  {
    alt: t('prideAlt'),
    src: '/assets/static/images/home/pride.webp',
    title: t('pride'),
    where: t('prideWhere'),
  },
  {
    alt: t('partyAlt'),
    src: '/assets/static/images/home/company.webp',
    title: t('party'),
    where: t('partyWhere'),
  },
  {
    alt: t('ballAlt'),
    src: '/assets/static/images/home/ball.webp',
    title: t('ball'),
    where: t('ballWhere'),
  },
])
</script>

<i18n lang="yaml">
de:
  ball: Abiball
  ballAlt: Decks neben einem Klavier und Ballonbuchstaben
  ballWhere: Baunatal, Juni 2024
  club: Clubs und Bars
  clubExamples: Clubnächte, Barabende
  company: Firmen und Messen
  companyExamples: Firmenfeiern, Konferenzen, Messestände
  lead: Sag mir, was deine Gäste lieben. Ich bereite mich darauf vor, auch mit Musik, die ich noch nie gespielt habe.
  party: Firmenfeier
  partyAlt: Decks vor einem offenen Feuer bei Nacht
  partyWhere: Kassel, August 2025
  pride: Pride
  prideAlt: cReal legt auf einer Straße voller Konfetti auf
  prideWhere: Hamburg, August 2025
  private: Private Feiern
  privateExamples: Hochzeiten, Abibälle
  request: Anfrage senden
  title: Dein Event
  underground: Underground und Festivals
  undergroundExamples: Hackercamps, Open Airs, Pride
en:
  ball: Graduation ball
  ballAlt: Decks next to a piano and balloon letters
  ballWhere: Baunatal, June 2024
  club: Clubs and bars
  clubExamples: Club nights, bar evenings
  company: Companies and trade fairs
  companyExamples: Staff parties, conferences, fair stands
  lead: Tell me what your guests love. I prepare for it, including music I haven’t played before.
  party: Company party
  partyAlt: Decks in front of an open fire at night
  partyWhere: Kassel, August 2025
  pride: Pride
  prideAlt: cReal playing on a street full of confetti
  prideWhere: Hamburg, August 2025
  private: Private parties
  privateExamples: Weddings, graduation balls
  request: Send a request
  title: Your event
  underground: Underground and festivals
  undergroundExamples: Hacker camps, open airs, Pride
</i18n>
