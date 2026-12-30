<template>
  <div class="border-line flex items-center gap-4 border-t py-4.5">
    <CrPlayButton :mix="mix" :queue="queue" />
    <NuxtLink
      class="min-w-0 flex-1 hover:[&_b]:underline"
      :to="localePath({ path: mix.path })"
      @click="store.isExpanded = false"
    >
      <b class="block text-lg leading-[1.3] font-semibold">{{ mix.title }}</b>
      <span class="small text-mute">{{ mix.date }}</span>
    </NuxtLink>
    <span v-if="mix.duration" class="small text-mute">
      {{ formatDuration(mix.duration) }}
    </span>
  </div>
</template>

<script setup lang="ts">
const { mix, queue } = defineProps<{ mix: MixItem; queue: MixItem[] }>()

const localePath = useLocalePath()
const store = usePlayerStore()
</script>
