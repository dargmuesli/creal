<template>
  <section class="pb-16 md:pb-30">
    <div class="site-width">
      <div class="mb-8 flex items-end justify-between gap-6">
        <h2 class="title-2">{{ t('title') }}</h2>
        <CrButton class="max-md:hidden" :to="localePath({ path: '/events' })">
          {{ t('all') }}
        </CrButton>
      </div>
      <CrEventNext :events="events" />
      <CrEventHighlights :events="events" />
      <CrButton
        class="mt-8 w-full md:hidden"
        :to="localePath({ path: '/events' })"
      >
        {{ t('all') }}
      </CrButton>
    </div>
  </section>
</template>

<script setup lang="ts">
const { events } = defineProps<{ events: EventItem[] }>()

const localePath = useLocalePath()
const { t } = useI18n()
</script>

<i18n lang="yaml">
de:
  all: Alle Events
  title: Aufgelegt in
en:
  all: All events
  title: As seen in
</i18n>
