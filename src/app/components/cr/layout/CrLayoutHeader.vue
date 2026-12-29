<template>
  <header
    class="sticky top-0 -mb-18 h-18 transition-colors md:-mb-22 md:h-22"
    :class="[isMenuOpen ? 'z-50' : 'z-30', { 'bg-ink': isSolid || isMenuOpen }]"
  >
    <div
      class="md:site-width ml-5 flex h-full items-center justify-between"
      :class="isMenuOpen ? 'mr-5' : 'mr-2'"
    >
      <NuxtLink :aria-label="t('home')" :to="localePath({ path: '/' })">
        <CrLogo class="size-10 md:size-12" />
      </NuxtLink>
      <nav
        :aria-label="t('main')"
        class="flex items-center gap-10 max-md:hidden"
      >
        <NuxtLink
          v-for="link in links"
          :key="link.path"
          class="hover:border-paper border-b-3 py-3 font-semibold"
          :class="isSection(link.path) ? 'border-paper' : 'border-transparent'"
          :to="localePath({ path: link.path })"
        >
          {{ link.label }}
        </NuxtLink>
        <CrButton
          class="h-12!"
          :to="localePath({ path: '/contact' })"
          variant="solid"
        >
          {{ t('booking') }}
        </CrButton>
      </nav>
      <div class="flex items-center gap-1 md:hidden">
        <CrButton
          v-if="!isMenuOpen"
          size="small"
          :to="localePath({ path: '/contact' })"
          variant="solid"
        >
          {{ t('booking') }}
        </CrButton>
        <CrIconButton
          :aria-expanded="isMenuOpen"
          :icon="isMenuOpen ? 'close' : 'menu'"
          :label="isMenuOpen ? t('menuClose') : t('menuOpen')"
          @click="isMenuOpen = !isMenuOpen"
        />
      </div>
    </div>
    <div
      v-if="isMenuOpen"
      class="bg-ink fixed inset-x-0 top-18 bottom-0 flex flex-col overflow-y-auto pb-8 md:hidden"
    >
      <nav :aria-label="t('main')" class="site-width flex-1 pt-10">
        <NuxtLink
          v-for="link in [...links, { label: t('booking'), path: '/contact' }]"
          :key="link.path"
          class="font-display block text-[5.5rem] leading-[1.12]"
          :to="localePath({ path: link.path })"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
      <div class="site-width">
        <CrButton
          class="w-full"
          :to="localePath({ path: '/contact' })"
          variant="creal"
        >
          {{ t('book') }}
        </CrButton>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useEventListener, useScrollLock, useWindowScroll } from '@vueuse/core'

const { isOverlay = false } = defineProps<{
  /** Whether the page starts with a photo that reaches below the header. */
  isOverlay?: boolean
}>()

const localePath = useLocalePath()
const route = useRoute()
const { t } = useI18n()
const { y } = useWindowScroll()

const isSolid = computed(() => !isOverlay || y.value > 40)
const links = computed(() => [
  { label: t('mixes'), path: '/mixes' },
  { label: t('events'), path: '/events' },
])

// Pages below a section belong to it too, which the router only knows for nested routes.
const isSection = (path: string) =>
  `${route.path}/`.startsWith(`${localePath({ path })}/`)

// menu
const isMenuOpen = useMenu()
watch(
  () => route.path,
  () => (isMenuOpen.value = false),
)
useEventListener('keydown', (event: KeyboardEvent) => {
  if (event.key === 'Escape') isMenuOpen.value = false
})
onMounted(() => {
  const isLocked = useScrollLock(document.documentElement)

  watch(isMenuOpen, (isOpen) => (isLocked.value = isOpen))
})
</script>

<i18n lang="yaml">
de:
  book: cReal buchen
  booking: Buchen
  events: Events
  home: DJ cReal, Startseite
  main: Hauptmenü
  menuClose: Menü schließen
  menuOpen: Menü öffnen
  mixes: Mixe
en:
  book: Book cReal
  booking: Booking
  events: Events
  home: DJ cReal, home
  main: Main
  menuClose: Close menu
  menuOpen: Open menu
  mixes: Mixes
</i18n>
