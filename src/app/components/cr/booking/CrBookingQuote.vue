<template>
  <figure class="flex items-start gap-4 md:gap-6">
    <div class="aspect-4/5 w-28 shrink-0 md:w-50">
      <img
        :alt="t('imageAlt')"
        class="photo"
        height="1000"
        loading="lazy"
        src="/assets/static/images/home/daniel.webp"
        width="800"
      />
    </div>
    <div>
      <blockquote
        class="font-display text-[1.875rem] leading-[1.04] md:text-[2.5rem]"
      >
        {{ t('quote') }}
      </blockquote>
      <figcaption class="small mt-3.5">
        <b>{{ NAME }}</b>
        <span class="text-mute block">{{ t('role') }}</span>
      </figcaption>
    </div>
  </figure>
</template>

<script setup lang="ts">
const NAME = 'Daniel Huhn'

const { t } = useI18n()
</script>

<i18n lang="yaml">
de:
  imageAlt: Porträt von Daniel Huhn
  quote: „Es sind mehrere Leute zu mir gekommen und haben sich dafür bedankt, dass cReal aufgelegt hat.“
  role: Privater Gastgeber
en:
  imageAlt: Portrait of Daniel Huhn
  quote: “Several people came up to me and thanked me for having cReal perform.”
  role: Private host
</i18n>
