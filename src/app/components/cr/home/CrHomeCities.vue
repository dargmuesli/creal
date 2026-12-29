<template>
  <section
    :aria-label="t('title')"
    class="surface-paper py-8 md:pt-13 md:pb-14"
  >
    <div class="site-width @container">
      <ul
        v-for="row in rows"
        :key="row.id"
        class="font-display flex justify-between leading-[1.04]"
        :class="row.class"
        :style="{ fontSize: row.fontSize }"
      >
        <li v-for="city in row.cities" :key="city.name">
          <NuxtLink
            class="decoration-[6px] underline-offset-[0.08em] hover:underline"
            :to="localePath({ path: '/events', query: { city: city.name } })"
          >
            {{ city.name }}
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const { t } = useI18n()

const cities = computed(() => ({
  // Widths are those of the name in League Gothic, in em, so that each row fills the line.
  berlin: { name: t('berlin'), width: 1.531 },
  cologne: { name: t('cologne'), width: Number(t('cologneWidth')) },
  frankfurt: { name: t('frankfurt'), width: 2.474 },
  hamburg: { name: t('hamburg'), width: 2.366 },
  karlsruhe: { name: t('karlsruhe'), width: 2.549 },
  kassel: { name: t('kassel'), width: 1.755 },
  potsdam: { name: t('potsdam'), width: 2.276 },
}))

const rows = computed(() => {
  const { berlin, cologne, frankfurt, hamburg, karlsruhe, kassel, potsdam } =
    cities.value
  const toRow = (
    id: string,
    className: string,
    minGap: number,
    row: (typeof berlin)[],
  ) => ({
    cities: row,
    class: className,
    // The last factor absorbs rounding, which would otherwise make a row overflow.
    fontSize: `calc((100cqw - ${minGap * (row.length - 1)}px) / ${(row.reduce((sum, { width }) => sum + width, 0) * 1.002).toFixed(3)})`,
    id,
  })

  return [
    toRow('wide-1', 'max-md:hidden', 44, [hamburg, berlin, cologne, frankfurt]),
    toRow('wide-2', 'max-md:hidden', 44, [karlsruhe, potsdam, kassel]),
    toRow('narrow-1', 'md:hidden', 18, [hamburg, berlin]),
    toRow('narrow-2', 'md:hidden', 18, [cologne, frankfurt]),
    toRow('narrow-3', 'md:hidden', 0, [karlsruhe]),
    toRow('narrow-4', 'md:hidden', 18, [potsdam, kassel]),
  ]
})
</script>

<i18n lang="yaml">
de:
  berlin: Berlin
  cologne: Köln
  cologneWidth: '1.144'
  frankfurt: Frankfurt
  hamburg: Hamburg
  karlsruhe: Karlsruhe
  kassel: Kassel
  potsdam: Potsdam
  title: Hier hat cReal gespielt
en:
  berlin: Berlin
  cologne: Cologne
  cologneWidth: '2.072'
  frankfurt: Frankfurt
  hamburg: Hamburg
  karlsruhe: Karlsruhe
  kassel: Kassel
  potsdam: Potsdam
  title: Cities played
</i18n>
