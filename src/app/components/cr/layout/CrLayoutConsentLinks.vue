<template>
  <NuxtLink
    class="py-2.5 underline underline-offset-4"
    :to="localePath({ path: '/privacy-policy' })"
  >
    {{ t('privacyPolicy') }}
  </NuxtLink>
  <NuxtLink
    class="py-2.5 underline underline-offset-4"
    :to="localePath({ path: '/legal-notice' })"
  >
    {{ t('legalNotice') }}
  </NuxtLink>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const { t } = useI18n()
</script>

<i18n lang="yaml">
de:
  legalNotice: Impressum
  privacyPolicy: Datenschutz
en:
  legalNotice: Legal notice
  privacyPolicy: Privacy policy
</i18n>
