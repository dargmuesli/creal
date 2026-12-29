<template>
  <ClientOnly>
    <!-- On the body, as the page is hidden while the player is expanded. -->
    <Teleport to="body">
      <dialog
        ref="dialog"
        aria-labelledby="booking-leave-title"
        class="surface-paper mx-auto mt-45 mb-auto w-[min(35rem,calc(100%-2.5rem))] p-8 backdrop:bg-black/78"
        @close="answer(false)"
      >
        <h2 id="booking-leave-title" class="title-4">{{ t('title') }}</h2>
        <p class="mt-3 mb-6">{{ t('text') }}</p>
        <div class="flex flex-wrap gap-4">
          <CrButton autofocus variant="ink" @click="dialog?.close()">
            {{ t('stay') }}
          </CrButton>
          <CrButton variant="ink-outline" @click="answer(true)">
            {{ t('leave') }}
          </CrButton>
        </div>
      </dialog>
    </Teleport>
  </ClientOnly>
</template>

<script setup lang="ts">
import { useEventListener } from '@vueuse/core'

const { isActive = false } = defineProps<{
  /** Whether leaving would lose something. */
  isActive?: boolean
}>()

const { t } = useI18n()
const dialog = useTemplateRef('dialog')

let resolve: ((isLeaving: boolean) => void) | undefined
const answer = (isLeaving: boolean) => {
  resolve?.(isLeaving)
  resolve = undefined
  dialog.value?.close()
}

onBeforeRouteLeave(() => {
  if (!isActive || !dialog.value) return

  answer(false)
  dialog.value.showModal()

  return new Promise<boolean>((done) => (resolve = done))
})

useEventListener('beforeunload', (event: BeforeUnloadEvent) => {
  if (!isActive) return

  event.preventDefault()
  // Also required: Chrome ignores preventDefault alone.
  event.returnValue = ''
})
</script>

<i18n lang="yaml">
de:
  leave: Seite verlassen
  stay: Weiterschreiben
  text: Du hast deine Nachricht noch nicht abgeschickt.
  title: Seite verlassen?
en:
  leave: Leave the page
  stay: Keep writing
  text: Your message hasn’t been sent yet.
  title: Leave this page?
</i18n>
