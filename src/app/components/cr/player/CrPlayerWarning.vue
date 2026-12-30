<template>
  <div class="@container absolute inset-0 cursor-default" @click.stop>
    <img v-if="store.mix?.image" alt="" class="photo" :src="store.mix.image" />
    <div
      class="bg-ink/88 absolute inset-0 flex flex-col items-start justify-end px-5 pt-4 pb-5 @min-[700px]:p-[clamp(1.5rem,3.6cqw,3rem)]"
    >
      <div
        ref="message"
        class="sticky bottom-24 transition-opacity duration-200 md:bottom-28"
        data-warning
      >
        <div role="status">
          <p
            class="font-display text-[clamp(1.625rem,calc(8.4cqw+4px),6.5rem)] leading-[0.95]"
          >
            {{ t('title') }}
          </p>
          <p
            class="mt-[clamp(6px,1.1cqw,14px)] text-[clamp(15px,2cqw,24px)] leading-[1.4] text-balance"
          >
            {{ t('description') }}
          </p>
        </div>
        <div class="mt-[clamp(12px,2.6cqw,32px)] flex items-center gap-3">
          <CrButton
            v-if="isWaiting"
            size="small"
            variant="creal"
            @click="store.isRevealed = true"
          >
            {{ t('show') }}
          </CrButton>
          <CrButton size="small" @click="switchMode('audio')">
            {{ t('audio') }}
          </CrButton>
          <span
            v-if="isRead && store.status === 'loading'"
            class="flex items-center gap-2.5 text-base"
          >
            <span
              class="size-5 animate-spin rounded-full border-3 border-t-transparent motion-reduce:hidden"
            />
            {{ t('loading') }}
          </span>
        </div>
      </div>
    </div>
    <div
      v-if="store.isWarning"
      class="bg-creal warning-line absolute inset-x-0 bottom-0 h-1 origin-left motion-reduce:hidden"
      data-warning
      :style="{ animationDuration: `${READING_TIME_MS}ms` }"
    />
  </div>
</template>

<script setup lang="ts">
import {
  useIntersectionObserver,
  usePreferredReducedMotion,
  useTimeoutFn,
} from '@vueuse/core'

const READING_TIME_MS = 3000

const store = usePlayerStore()
const { switchMode } = usePlayer()
const { t } = useI18n()
const motion = usePreferredReducedMotion()

// A fast connection would otherwise take the warning away before it could be read, so the time counts while it is in view.
const isRead = ref(false)
const { start, stop } = useTimeoutFn(
  () => (isRead.value = true),
  READING_TIME_MS,
  { immediate: false },
)
useIntersectionObserver(
  useTemplateRef('message'),
  ([entry]) => {
    store.isWarning = !!entry?.isIntersecting
    if (store.isWarning) start()
    else stop()
  },
  { rootMargin: '-72px 0px -76px', threshold: 0.9 }, // the header and the player
)
onBeforeUnmount(() => (store.isWarning = false))

const isReady = computed(() => isRead.value && store.status === 'playing')
const isWaiting = computed(() => isReady.value && motion.value === 'reduce')

watch(isReady, (value) => {
  if (value && motion.value !== 'reduce') store.isRevealed = true
})
</script>

<i18n lang="yaml">
de:
  audio: Nur Audio
  description: Kann bei fotosensibler Epilepsie Anfälle auslösen.
  loading: Video lädt
  show: Video zeigen
  title: Enthält Stroboskopeffekte
en:
  audio: Audio only
  description: May trigger seizures in people with photosensitive epilepsy.
  loading: Loading video
  show: Show video
  title: Contains flashing lights
</i18n>
