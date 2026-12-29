<template>
  <section class="surface-creal py-14 md:py-22">
    <div
      class="site-width flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
    >
      <div>
        <h2 class="title-1">{{ t('title') }}</h2>
        <p class="lead mt-5">{{ t('lead') }}</p>
      </div>
      <CrButton
        size="large"
        :to="localePath({ path: '/contact' })"
        variant="ink"
      >
        {{ t('request') }}
      </CrButton>
    </div>
  </section>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const { t } = useI18n()
</script>

<i18n lang="yaml">
de:
  lead: Du planst etwas? Eine grobe Idee reicht für den Anfang.
  request: Anfrage senden
  title: cReal buchen
en:
  lead: Planning something? A rough idea is enough to get started.
  request: Send a request
  title: Book cReal
</i18n>
