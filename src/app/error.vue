<template>
  <div>
    <!-- `NuxtLayout` can't be the root element (https://github.com/nuxt/nuxt/issues/25214) -->
    <NuxtLayout>
      <div class="site-width min-h-160 pt-10 pb-16 md:pt-16 md:pb-30">
        <h1 class="title-1">{{ title }}</h1>
        <p class="lead mt-6 mb-8">{{ text }}</p>
        <div class="flex flex-wrap gap-4">
          <CrButton
            :to="localePath({ path: '/mixes' })"
            variant="creal"
            @click.capture.exact.prevent="leave('/mixes')"
          >
            {{ t('listen') }}
          </CrButton>
          <CrButton
            :to="localePath({ path: '/' })"
            @click.capture.exact.prevent="leave('/')"
          >
            {{ t('home') }}
          </CrButton>
        </div>
        <pre
          v-if="!runtimeConfig.public.vio.isInProduction && error.stack"
          class="text-mute mt-10 overflow-x-auto text-sm"
          tabindex="0"
          >{{ error.stack }}</pre>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from 'nuxt/app'

const { error } = defineProps<{ error: NuxtError }>()

const { t } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()

const isMissing = computed(() => error.status === 404)
const title = computed(() =>
  isMissing.value ? t('missingTitle') : t('failedTitle'),
)
const text = computed(() =>
  isMissing.value ? t('missingText') : t('failedText'),
)

const leave = (path: string) => clearError({ redirect: localePath({ path }) })

useAppLayout()
useCrealHeadDefault({ title: title.value })
</script>

<i18n lang="yaml">
de:
  failedText: Bitte versuch es gleich noch einmal.
  failedTitle: Da ist etwas schiefgelaufen
  home: Zur Startseite
  listen: Einen Mix hören
  missingText: Diese Adresse gibt es nicht oder nicht mehr.
  missingTitle: Seite nicht gefunden
en:
  failedText: Please try again in a moment.
  failedTitle: Something went wrong
  home: Go to the home page
  listen: Listen to a mix
  missingText: This address doesn’t exist, or no longer does.
  missingTitle: Page not found
</i18n>
