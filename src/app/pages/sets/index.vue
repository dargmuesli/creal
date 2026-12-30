<template>
  <div class="site-width pt-10 pb-16 md:pt-16 md:pb-30">
    <h1 class="title-1 mb-12">{{ t('mixes') }}</h1>
    <CrListError
      v-if="mixesError"
      :message="t('mixesFailed')"
      @retry="mixesRefresh()"
    />
    <p
      v-else-if="!mixes.length"
      class="text-mute flex items-center gap-3"
      role="status"
    >
      <CrSpinner />
      {{ t('loading') }}
    </p>
    <template v-else>
      <ul>
        <li
          v-for="{ mix, info } in own"
          :key="mix.path"
          class="border-line grid grid-cols-[5.25rem_minmax(0,1fr)_auto] items-center gap-3.5 border-t py-5 md:grid-cols-[8.75rem_minmax(0,1fr)_5.625rem_auto] md:gap-7"
        >
          <NuxtLink
            aria-hidden="true"
            tabindex="-1"
            :to="localePath({ path: mix.path })"
          >
            <CrPlayerCover class="size-21 md:size-35" :mix="mix" />
          </NuxtLink>
          <div>
            <h2 class="title-4">
              <NuxtLink class="hover-line" :to="localePath({ path: mix.path })">
                {{ mix.title }}
              </NuxtLink>
            </h2>
            <p class="small text-mute mt-1.5">{{ info }}</p>
          </div>
          <span class="text-mute max-md:hidden">
            {{ mix.duration ? formatDuration(mix.duration) : '' }}
          </span>
          <CrPlayButton :mix="mix" :queue="ownQueue" />
        </li>
      </ul>
      <template v-if="archive.length">
        <h2 class="title-2 mt-24 mb-10">{{ t('archive') }}</h2>
        <div class="grid gap-12 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          <section v-for="{ year, items } in years" :key="year">
            <h3 class="title-4 mb-3">{{ year }}</h3>
            <ul>
              <li
                v-for="mix in items"
                :key="mix.path"
                class="border-line flex items-center gap-3.5 border-t py-1"
              >
                <CrPlayButton :mix="mix" :queue="archive" size="small" />
                <NuxtLink
                  class="group flex flex-1 justify-between gap-3 py-3"
                  :to="localePath({ path: mix.path })"
                >
                  <span class="group-hover:underline">
                    {{ mix.month ?? t('fullYear') }}
                  </span>
                  <span v-if="mix.duration" class="text-mute">
                    {{ formatDuration(mix.duration) }}
                  </span>
                </NuxtLink>
              </li>
            </ul>
          </section>
        </div>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const { t } = useI18n()
const { mixes, mixesError, mixesRefresh } = await useCatalog()

const ownQueue = computed(() => mixes.value.filter(({ isOwn }) => isOwn))
const own = computed(() =>
  ownQueue.value.map((mix) => ({
    info: [mix.sound, mix.date, mix.event && getEventPlace(mix.event)]
      .filter(Boolean)
      .join(' · '),
    mix,
  })),
)

// Newest first, with a year's summary above its months.
const years = computed(() => {
  const others = mixes.value.filter(({ isOwn }) => !isOwn)

  return [...new Set(others.map(({ year }) => year))]
    .sort()
    .reverse()
    .map((year) => ({
      items: others
        .filter((mix) => mix.year === year)
        .sort((a, b) => Number(!!a.month) - Number(!!b.month)),
      year,
    }))
})
const archive = computed(() => years.value.flatMap(({ items }) => items))

useCrealHeadDefault({
  description: t('description'),
  title: t('mixes'),
})
</script>

<i18n lang="yaml">
de:
  archive: Trap Nation Radio
  description: Alle Live Sets von cReal zum Anhören, dazu Trap Nation Radio mit Tracklists.
  fullYear: Ganzes Jahr
  loading: Sets werden geladen
  mixes: Live Sets
  mixesFailed: Die Sets konnten nicht geladen werden.
en:
  archive: Trap Nation Radio
  description: All live sets by cReal to listen to, plus Trap Nation Radio with tracklists.
  fullYear: Full year
  loading: Loading sets
  mixes: Live Sets
  mixesFailed: The sets didn’t load.
</i18n>
