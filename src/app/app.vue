<template>
  <div
    :class="{ 'pb-19 md:pb-24': store.mix && !store.isExpanded }"
    :data-is-loading="isLoading"
    data-testid="is-loading"
  >
    <NuxtRouteAnnouncer />
    <div v-show="!store.isExpanded">
      <NuxtLayout>
        <!-- `NuxtLayout` can't have mulitple child nodes (https://github.com/nuxt/nuxt/issues/21759) -->
        <NuxtPage />
      </NuxtLayout>
    </div>
    <CrPlayer />
    <VioSonner />
  </div>
</template>

<script setup lang="ts">
const siteConfig = useSiteConfig()
const store = usePlayerStore()

const { loadingIds, indicateLoadingDone } = useLoadingDoneIndicator('app')

// computations
const isLoading = computed(() => !!loadingIds.value.length)

// The expanded player takes the page's place, so the page's scroll position is kept for the way back.
let scrollY = 0
watch(
  () => store.isExpanded,
  (isExpanded) => {
    if (isExpanded) scrollY = window.scrollY
  },
  { flush: 'pre' },
)
watch(
  () => store.isExpanded,
  (isExpanded) => window.scrollTo({ top: isExpanded ? 0 : scrollY }),
  { flush: 'post' },
)

// lifecycle
onMounted(() => {
  indicateLoadingDone()
})

// initialization
useAppLayout()
usePolyfills()
useSchemaOrg([
  defineWebSite({
    description: siteConfig.description,
  }),
])
useVioGtag()
</script>
