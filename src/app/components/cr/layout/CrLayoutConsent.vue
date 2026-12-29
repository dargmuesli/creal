<template>
  <!-- The class lets the cookie module hide this before hydration once a choice was made. -->
  <section
    v-if="isSettingsOpen || !cookieControl.isConsentGiven.value"
    :aria-label="t('cookies')"
    class="border-line bg-raised border-b-2 py-4"
    :class="{ cookieControl__Bar: !isSettingsOpen }"
    data-testid="consent"
  >
    <div
      class="site-width flex items-center justify-between gap-3 max-md:flex-col max-md:items-stretch md:gap-6"
    >
      <template v-if="isSettingsOpen">
        <div>
          <b>{{ t('settings') }}</b>
          <label class="text-mute flex min-h-11 items-center gap-3">
            <input checked class="text-field size-6" disabled type="checkbox" />
            {{ t('necessary') }}
          </label>
          <label class="flex min-h-11 cursor-pointer items-center gap-3">
            <input
              v-model="isAnalyticsAllowed"
              class="bg-ink text-creal size-6 focus:ring-0"
              type="checkbox"
            />
            {{ t('analytics') }}
          </label>
        </div>
        <CrButton size="small" @click="save(isAnalyticsAllowed)">
          {{ t('save') }}
        </CrButton>
      </template>
      <template v-else>
        <p class="max-md:text-[15px]">{{ t('question') }}</p>
        <div class="grid shrink-0 grid-cols-2 gap-3 md:flex">
          <CrButton size="small" @click="save(false)">
            {{ t('decline') }}
          </CrButton>
          <CrButton size="small" @click="save(true)">{{
            t('accept')
          }}</CrButton>
          <CrButton
            class="border-transparent! max-md:col-span-2"
            size="small"
            @click="isSettingsOpen = true"
          >
            {{ t('more') }}
          </CrButton>
        </div>
      </template>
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
const { locale, t } = useI18n()

const isAnalyticsAllowed = ref(
  !!cookieControl.cookiesEnabledIds.value?.includes(GTAG_COOKIE_ID),
)

const save = (isAllowed: boolean) => {
  const { necessary, optional } = cookieControl.moduleOptions.cookies
  const cookies = [...necessary, ...(isAllowed ? optional : [])]

  isAnalyticsAllowed.value = isAllowed
  cookieControl.isConsentGiven.value = true
  cookieControl.cookiesEnabled.value = cookies
  cookieControl.cookiesEnabledIds.value = cookies.map(({ id }) => id)
  isSettingsOpen.value = false
}
</script>

<i18n lang="yaml">
de:
  accept: Akzeptieren
  analytics: 'Google Analytics: Besuche, gestartete Mixe, gesendete Anfragen'
  cookies: Cookies
  decline: Ablehnen
  more: Einstellungen
  necessary: 'Notwendig: deine Cookie-Auswahl und der zuletzt gehörte Mix'
  question: Darf cReal mit Google Analytics zählen, wie oft jemand die Seite besucht, einen Mix startet oder eine Anfrage sendet?
  save: Auswahl speichern
  settings: Cookie-Einstellungen
en:
  accept: Accept
  analytics: 'Google Analytics: visits, started mixes, sent requests'
  cookies: Cookies
  decline: Decline
  more: Settings
  necessary: 'Necessary: your cookie choice and the mix you were playing'
  question: May cReal use Google Analytics to count visits, started mixes and sent requests?
  save: Save choice
  settings: Cookie settings
</i18n>
