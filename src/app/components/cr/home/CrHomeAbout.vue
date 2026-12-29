<template>
  <section class="pb-16 md:pb-30">
    <div class="site-width grid items-center gap-8 md:grid-cols-2 md:gap-6">
      <img
        :alt="t('imageAlt')"
        class="block aspect-square w-full object-cover object-[62%_40%] grayscale"
        height="1000"
        loading="lazy"
        src="/assets/static/images/home/about.webp"
        width="1000"
      />
      <div class="md:pl-[clamp(0px,3vw,3rem)]">
        <h2 class="title-2">{{ t('title') }}</h2>
        <p class="lead mt-7">{{ t('lead') }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
</script>

<i18n lang="yaml">
de:
  imageAlt: cReal mit Cap und Brille an den Decks in Karlsruhe
  lead: DJ und Eventveranstalter, gelegentlich mit Doubletime-Rap. Am meisten zu Hause in Acid Techno, Bounce und House.
  title: Über cReal
en:
  imageAlt: cReal in a cap and glasses at the decks in Karlsruhe
  lead: DJ and event organizer, occasionally rapping double times. Most at home in acid techno, bounce and house.
  title: About
</i18n>
