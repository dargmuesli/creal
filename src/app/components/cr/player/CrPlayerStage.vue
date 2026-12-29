<template>
  <!-- CrPlayer lays the video over this box, which keeps its place in the page. -->
  <div ref="box" class="relative aspect-video overflow-hidden bg-black">
    <slot />
  </div>
</template>

<script setup lang="ts">
const { isActive = true, stage } = defineProps<{
  /** Whether the video belongs here, as opposed to the slot's placeholder. */
  isActive?: boolean
  stage: VideoStage
}>()

const store = usePlayerStore()
const box = useTemplateRef<HTMLElement>('box')

const clear = () => {
  if (store.stages[stage] === box.value)
    Reflect.deleteProperty(store.stages, stage)
}

let element: HTMLElement | undefined

watchPostEffect(() => {
  element = box.value ?? undefined

  if (isActive && element) store.stages[stage] = element
  else if (store.stages[stage] === element)
    Reflect.deleteProperty(store.stages, stage)
})
onBeforeUnmount(clear)
</script>
