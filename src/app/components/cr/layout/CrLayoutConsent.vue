<template>
  <!-- It comes first in the document, but sticks to the bottom, where it leaves room for the page's end. -->
  <!-- The class lets the cookie module hide this before hydration once a choice was made. -->
  <section
    v-if="isSettingsOpen || !cookieControl.isConsentGiven.value"
    :aria-label="t('settings')"
    class="surface-paper sticky z-39 order-last max-h-[calc(100dvh-5rem)] overflow-y-auto py-6 md:py-9"
    :class="[
      store.mix ? 'bottom-19 md:bottom-24' : 'bottom-0',
      { cookieControl__Bar: !isSettingsOpen, hidden: store.isWarning },
    ]"
    data-testid="consent"
  >
    <div
      v-if="isSettingsOpen"
      class="site-width grid gap-5 lg:grid-cols-[4fr_7fr] lg:gap-x-18"
    >
      <h2
        ref="heading"
        class="title-3 outline-none max-md:text-[2.75rem]"
        tabindex="-1"
      >
        {{ t('choose') }}
      </h2>
      <div class="lg:row-span-2">
        <label
          v-for="{ description, id, title } in services"
          :key="id"
          class="border-line-light grid cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b py-3.5 first:pt-0"
        >
          <b class="text-lg font-semibold">{{ title }}</b>
          <input
            v-model="allowedIds"
            class="border-ink before:bg-ink checked:bg-ink! checked:before:bg-paper relative h-7.5 w-13 cursor-pointer appearance-none rounded-full border-2 bg-transparent bg-none! before:absolute before:top-1 before:left-1 before:size-4.5 before:rounded-full before:transition-transform checked:before:translate-x-5.5 focus:ring-0 focus:ring-offset-0"
            role="switch"
            type="checkbox"
            :value="id"
          />
          <span class="small text-mute-dark col-span-2">{{ description }}</span>
        </label>
        <div class="flex flex-wrap items-center justify-between gap-x-4 pt-3.5">
          <b class="text-lg font-semibold">{{ t('necessary') }}</b>
          <span class="small text-mute-dark">{{ t('alwaysOn') }}</span>
          <p class="small text-mute-dark mt-1 w-full">
            {{ t('necessaryDescription') }}
          </p>
        </div>
      </div>
      <div class="flex gap-4 text-base lg:self-end">
        <CrLayoutConsentLinks />
      </div>
      <div class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:col-start-2">
        <CrButton class="px-2!" variant="ink-outline" @click="save([])">
          {{ t('declineAll') }}
        </CrButton>
        <CrButton class="px-2!" variant="ink-outline" @click="save(allIds)">
          {{ t('acceptAll') }}
        </CrButton>
        <CrButton
          class="px-2! max-md:order-first max-md:col-span-2"
          variant="ink-outline"
          @click="save(allowedIds)"
        >
          {{ t('save') }}
        </CrButton>
      </div>
    </div>
    <div
      v-else
      class="site-width grid items-end gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-y-2"
    >
      <div>
        <h2 class="title-3 max-md:text-[2.75rem]">{{ t('question') }}</h2>
        <p class="mt-2.5 max-w-160 text-base leading-[1.45] md:text-[17px]">
          {{ t('description') }}
        </p>
      </div>
      <div class="grid grid-cols-2 gap-3 lg:grid-cols-[repeat(2,11.875rem)]">
        <CrButton class="px-2!" variant="ink-outline" @click="save([])">
          {{ t('decline') }}
        </CrButton>
        <CrButton class="px-2!" variant="ink-outline" @click="save(allIds)">
          {{ t('accept') }}
        </CrButton>
      </div>
      <div class="flex flex-wrap gap-x-4 text-base lg:col-span-2">
        <button class="link" type="button" @click="isSettingsOpen = true">
          {{ t('more') }}
        </button>
        <CrLayoutConsentLinks />
      </div>
    </div>
  </section>
  <!-- Stores the choice made above, its own dialog stays unused. -->
  <ClientOnly>
    <div class="hidden"><CookieControl :locale /></div>
  </ClientOnly>
</template>

<script setup lang="ts">
import { GTAG_COOKIE_ID } from '@dargmuesli/nuxt-vio/shared/utils/constants'

const cookieControl = useCookieControl()
const isSettingsOpen = useConsentSettings()
const store = usePlayerStore()
const { locale, t } = useI18n()

const services = computed(() => [
  {
    description: t('analyticsDescription'),
    id: GTAG_COOKIE_ID,
    title: t('analytics'),
  },
  {
    description: t('errorsDescription'),
    id: SENTRY_COOKIE_ID,
    title: t('errors'),
  },
])
const allIds = [GTAG_COOKIE_ID, SENTRY_COOKIE_ID]
const allowedIds = ref(
  allIds.filter((id) => cookieControl.cookiesEnabledIds.value?.includes(id)),
)

const save = (ids: string[]) => {
  const { necessary, optional } = cookieControl.moduleOptions.cookies
  const cookies = [
    ...necessary,
    ...optional.filter(({ id }) => ids.includes(id)),
  ]

  allowedIds.value = ids
  cookieControl.isConsentGiven.value = true
  cookieControl.cookiesEnabled.value = cookies
  cookieControl.cookiesEnabledIds.value = cookies.map(({ id }) => id)
  isSettingsOpen.value = false
}

const heading = useTemplateRef('heading')
watch(isSettingsOpen, () => heading.value?.focus(), { flush: 'post' })
</script>

<i18n lang="yaml">
de:
  accept: Akzeptieren
  acceptAll: Alles akzeptieren
  alwaysOn: Immer an
  analytics: Statistik
  analyticsDescription: Google Analytics zählt Besuche, gestartete Sets und Anfragen. Cookies bis zu 2 Jahre, Daten 14 Monate. Google Ireland, auch USA.
  choose: Was darf ich auflegen?
  decline: Ablehnen
  declineAll: Alles ablehnen
  description: Google Analytics zählt Besuche, gestartete Sets und Anfragen und setzt dafür Cookies. Die Daten können auch in die USA gelangen. Sentry meldet Fehler, misst Ladezeiten und speichert in der EU. Beide lesen dafür Daten aus deinem Browser aus. Du kannst das unten auf der Seite jederzeit ändern.
  errors: Fehler und Ladezeiten
  errorsDescription: Sentry meldet, wenn etwas langsam lädt oder nicht funktioniert, bei Fehlern auch die letzten Schritte auf der Seite. Daten 90 Tage in Frankfurt.
  more: Einzeln auswählen
  necessary: Notwendig
  necessaryDescription: Deine Auswahl hier, die Stelle im zuletzt gehörten Set und der Schutz vor Bots durch Cloudflare.
  question: Darf ich Cookies auflegen?
  save: Auswahl speichern
  settings: Cookie-Einstellungen
en:
  accept: Accept
  acceptAll: Accept all
  alwaysOn: Always on
  analytics: Statistics
  analyticsDescription: Google Analytics counts visits, started sets and requests. Cookies for up to 2 years, data for 14 months. Google Ireland, also USA.
  choose: What may I mix in?
  decline: Decline
  declineAll: Decline all
  description: Google Analytics counts visits, started sets and requests, and sets cookies to do so. The data may also reach the USA. Sentry reports errors, measures loading times and stores its data in the EU. Both read data from your browser for this. You can change this at the bottom of the page at any time.
  errors: Errors and loading times
  errorsDescription: Sentry reports when something loads slowly or doesn’t work, and for errors also the last steps on the page. Data for 90 days in Frankfurt.
  more: Choose individually
  necessary: Necessary
  necessaryDescription: Your choice here, your position in the last set and Cloudflare’s protection against bots.
  question: May I mix in some cookies?
  save: Save choice
  settings: Cookie settings
</i18n>
