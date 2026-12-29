<template>
  <footer class="py-9">
    <div
      class="site-width flex justify-between gap-6 max-md:flex-col md:items-center"
    >
      <NuxtLink
        :aria-label="t('home')"
        class="self-start"
        :to="localePath({ path: '/' })"
      >
        <CrLogo class="size-11" />
      </NuxtLink>
      <div
        class="text-mute *:hover:text-paper flex flex-wrap gap-x-9 text-base *:py-3 *:hover:underline"
      >
        <NuxtLink :to="localePath({ path: '/legal-notice' })">
          {{ t('legalNotice') }}
        </NuxtLink>
        <NuxtLink :to="localePath({ path: '/privacy-policy' })">
          {{ t('privacyPolicy') }}
        </NuxtLink>
        <button type="button" @click="openSettings">{{ t('cookies') }}</button>
        <NuxtLink
          v-for="other in locales.filter(({ code }) => code !== locale)"
          :key="other.code"
          :hreflang="other.code"
          :lang="other.code"
          :to="
            switchLocalePath(other.code) ||
            localePath({ path: '/' }, other.code)
          "
        >
          {{ other.name }}
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { locale, locales, t } = useI18n()
const isSettingsOpen = useConsentSettings()

const openSettings = () => {
  isSettingsOpen.value = true
  window.scrollTo({ top: 0 })
}
</script>

<i18n lang="yaml">
de:
  cookies: Cookie-Einstellungen
  home: DJ cReal, Startseite
  legalNotice: Impressum
  privacyPolicy: Datenschutz
en:
  cookies: Cookie settings
  home: DJ cReal, home
  legalNotice: Legal notice
  privacyPolicy: Privacy policy
</i18n>
