<template>
  <div>
    <CrHomeHero :events="events" :mixes="mixes" />
    <CrHomeCities />
    <CrHomeListen
      :has-error="!!mixesError"
      :mixes="mixes"
      @retry="mixesRefresh()"
    />
    <CrHomePlayed :events="events" />
    <CrHomeOccasions />
    <CrHomeHosts />
    <CrHomeAbout />
    <CrHomeBook />
  </div>
</template>

<script setup lang="ts">
definePageMeta({ isHeaderOverlay: true })

const { t } = useI18n()
const { events, mixes, mixesError, mixesRefresh } = await useCatalog()

useCrealHeadDefault(
  { description: () => t('description') },
  { headline: 'DJ', title: 'cReal' },
)
// Adds to the person the site identity already describes.
useSchemaOrg([
  definePerson({
    '@id': '#identity',
    image: '/assets/static/images/home/about.webp',
    jobTitle: 'DJ',
    name: 'cReal',
  }),
])
</script>

<i18n lang="yaml">
de:
  description: DJ cReal, vom Underground-Club bis zur Hochzeit. Für Clubs, Festivals, private Feiern und Firmenevents.
en:
  description: DJ cReal, from underground clubs to weddings. Playing clubs, festivals, private parties and company events.
</i18n>
