<template>
  <div class="cr-rider">
    <div
      class="site-width pt-10 pb-16 md:pt-16 md:pb-30 print:w-full print:p-0"
    >
      <div
        class="mb-14 flex flex-col gap-6 md:flex-row md:flex-wrap md:items-end md:justify-between print:mb-6"
      >
        <div>
          <h1 class="title-1 print:text-6xl">{{ t('title') }}</h1>
          <p class="text-mute mt-4 print:mt-2 print:text-sm print:text-black">
            {{ t('updated', { date: updatedAt }) }}
          </p>
        </div>
        <CrButton class="print:hidden" @click="print">
          {{ t('print') }}
        </CrButton>
      </div>
      <div
        class="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3 print:grid-cols-1 print:gap-y-5"
      >
        <section v-for="list in lists" :key="list.heading">
          <h2 class="title-4 mb-4 print:mb-1 print:text-3xl">
            {{ list.heading }}
          </h2>
          <ul>
            <li
              v-for="item in list.items"
              :key="item"
              class="border-line print:border-line-light border-t py-3.5 print:py-1.5 print:text-sm"
            >
              {{ item }}
            </li>
          </ul>
        </section>
      </div>
    </div>
    <section class="surface-creal py-14 md:py-22 print:hidden">
      <div
        class="site-width flex flex-col gap-6 md:flex-row md:flex-wrap md:items-end md:justify-between"
      >
        <div>
          <h2 class="title-2">{{ t('ctaTitle') }}</h2>
          <p class="lead mt-4">{{ t('ctaText') }}</p>
        </div>
        <CrButton :to="localePath({ path: '/contact' })" variant="ink">
          {{ t('ctaButton') }}
        </CrButton>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const UPDATED_AT = '2026-09-17'

const { locale, t } = useI18n()
const localePath = useLocalePath()

const updatedAt = computed(() =>
  new Intl.DateTimeFormat(getDateLocale(locale.value), {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(UPDATED_AT)),
)
const lists = computed(() => [
  {
    heading: t('bring'),
    items: [
      t('bringController'),
      t('bringMedia'),
      t('bringHeadphones'),
      t('bringMicrophone'),
      t('bringLaptop'),
      t('bringHotspot'),
    ],
  },
  {
    heading: t('venue'),
    items: [
      t('audioMaster'),
      t('audioMonitor'),
      t('boothTable'),
      t('boothPower'),
      t('boothWeather'),
    ],
  },
  {
    heading: t('info'),
    items: [
      t('infoStreaming'),
      t('infoSoundcheck'),
      t('infoMicrophone'),
      t('infoBattery'),
    ],
  },
])

const print = () => window.print()

useCrealHeadDefault({ description: t('description'), title: t('title') })
</script>

<i18n lang="yaml">
de:
  audioMaster: Anschluss an die Anlage über 2× XLR (symmetrisch, bevorzugt) oder 2× Cinch (unsymmetrisch).
  audioMonitor: 'Idealerweise ein oder zwei Monitorboxen (2× 6,35-mm-Klinke, symmetrisch).'
  boothPower: "Eine geerdete 230-V-Steckdose für Sets länger als 2\u00A0Stunden. Beim Streaming eine zweite zum Laden des Hotspots."
  boothTable: "Ein stabiler, ebener Tisch in Stehhöhe mit mindestens 50\u00A0×\u00A035\u00A0cm Fläche."
  boothWeather: Draußen eine Überdachung für das DJ-Pult.
  bring: Das bringe ich mit
  bringController: Standalone-Controller Denon DJ Prime GO+
  bringHeadphones: Kopfhörer
  bringHotspot: Hotspot für Musikstreaming, auf Wunsch
  bringLaptop: Laptop für Änderungen an der Musikbibliothek vor Ort, auf Wunsch
  bringMedia: Musik auf USB-Sticks
  bringMicrophone: Mikrofon, auf Wunsch
  ctaButton: Melde dich
  ctaText: Melde dich jetzt, dann finden wir eine Lösung.
  ctaTitle: Fehlt etwas?
  description: 'Technischer Rider für die Buchung von DJ cReal: was ich mitbringe, vom Controller Denon DJ Prime GO+ bis zum Hotspot, und was die Location für Ton, Strom und das DJ-Pult stellt.'
  info: Gut zu wissen
  infoBattery: "Der Controller braucht höchstens 30\u00A0W und läuft ohne Stromanschluss mindestens 2\u00A0Stunden per Akku."
  infoMicrophone: Ein Mikrofon der Location geht auch, anschließbar über XLR oder 6,35-mm-Klinke.
  infoSoundcheck: Idealerweise gibt es vor der Veranstaltung einen Soundcheck.
  infoStreaming: Musikstreaming ist auf Wunsch möglich, über das WLAN der Location oder bei gutem Mobilfunkempfang über meinen Hotspot.
  print: Auf einer Seite drucken
  title: Technischer Rider
  updated: 'Zuletzt aktualisiert am {date}'
  venue: Das stellt die Location
en:
  audioMaster: Connection to the PA via 2× XLR (balanced, preferred) or 2× RCA (unbalanced).
  audioMonitor: "Ideally one or two booth monitors (2× 6.35\u00A0mm jack, balanced)."
  boothPower: "One grounded 230\u00A0V socket for sets longer than 2\u00A0hours. When streaming, a second one to charge the hotspot."
  boothTable: "A stable, level table at standing height with at least 50\u00A0×\u00A035\u00A0cm of space."
  boothWeather: Outdoors, a roof or cover over the booth.
  bring: What I bring
  bringController: Denon DJ Prime GO+ standalone controller
  bringHeadphones: Headphones
  bringHotspot: Hotspot for music streaming, on request
  bringLaptop: Laptop for on-site changes to the music library, on request
  bringMedia: Music on USB sticks
  bringMicrophone: Microphone, on request
  ctaButton: Get in touch
  ctaText: Get in touch now and we’ll find a solution.
  ctaTitle: Something missing?
  description: 'Technical rider for booking DJ cReal: what I bring, from the Denon DJ Prime GO+ controller to the hotspot, and what the venue provides for audio, power and the booth.'
  info: Good to know
  infoBattery: "The controller draws 30\u00A0W at most and runs on battery for at least 2\u00A0hours when no power is available."
  infoMicrophone: "A venue microphone works too, connected via XLR or 6.35\u00A0mm jack."
  infoSoundcheck: I prefer a soundcheck before the event.
  infoStreaming: Music streaming is possible on request, via the venue’s Wi-Fi or, with good mobile reception, via my hotspot.
  print: Print on one page
  title: Technical rider
  updated: 'Last updated on {date}'
  venue: What the venue provides
</i18n>

<!-- The header, footer, player and consent belong to the layout, which this page cannot style otherwise. -->
<style>
/* stylelint-disable plugin/no-unsupported-browser-features -- without support, the page prints with the layout */
@media print {
  @page {
    margin: 12mm;
    background: #fff;
  }

  html:has(.cr-rider),
  body:has(.cr-rider) {
    color-scheme: light !important;
    background: #fff !important;
    color: #000 !important;
  }

  body:has(.cr-rider)
    :is(
      header,
      footer,
      [data-testid='consent'],
      [data-testid='player'],
      [data-sonner-toaster]
    ) {
    display: none !important;
  }

  body:has(.cr-rider) main,
  body:has(.cr-rider) [data-testid='is-loading'] {
    padding: 0 !important;
    min-height: 0 !important;
  }

  body:has(.cr-rider) [data-testid='is-loading'] div {
    min-height: 0 !important;
  }
}
</style>
