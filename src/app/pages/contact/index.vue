<template>
  <div
    class="site-width grid grid-cols-1 gap-10 pt-10 pb-16 md:pt-16 md:pb-30 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-18"
  >
    <div>
      <h1 class="title-1">{{ t('title') }}</h1>
      <p class="lead mt-6 mb-10">{{ t('lead') }}</p>
      <CrBookingQuote class="mb-10 max-md:hidden" />
      <p>
        {{ t('needs') }}
        <br />
        <NuxtLink class="link" :to="localePath({ path: '/rider' })">
          {{ t('rider') }}
        </NuxtLink>
      </p>
    </div>
    <div>
      <CrBookingForm />
    </div>
    <CrBookingQuote class="md:hidden" />
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

useCrealHeadDefault({ description: t('description'), title: t('title') })
</script>

<i18n lang="yaml">
de:
  description: 'DJ cReal für deinen Club, deine Feier oder dein Firmenevent buchen: Erzähl von deinem Event und sende eine Anfrage.'
  lead: Erzähl mir von deinem Event. Ich melde mich in Kürze per E-Mail bei dir.
  needs: 'Ich brauche nur einen Tisch, eine Steckdose und einen Audioanschluss.'
  rider: Technischer Rider
  title: cReal buchen
en:
  description: 'Book DJ cReal for your club night, party or company event: tell me about your event and send a request.'
  lead: Tell me about your event. I’ll get back to you shortly by email.
  needs: 'All I need: a table, a socket and an audio connection.'
  rider: Technical rider
  title: Book cReal
</i18n>
