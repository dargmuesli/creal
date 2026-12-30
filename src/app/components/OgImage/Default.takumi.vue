<template>
  <div class="flex h-full w-full bg-[#0b0b0b] text-[#f4f4f2]">
    <img
      alt="DJ cReal"
      class="object-cover"
      height="630"
      src="/assets/static/images/og.jpg"
      width="400"
    />
    <div class="flex h-full w-[800px] flex-col justify-between p-16">
      <img alt="" height="96" src="/assets/static/logos/creal.svg" width="96" />
      <div class="flex flex-col">
        <div
          class="text-[36px] font-semibold text-[#b4b4b0]"
          style="font-family: Inter, sans-serif"
        >
          {{ headline }}
        </div>
        <div
          class="line-clamp-3 block text-[128px] leading-[0.95]"
          style="font-family: 'League Gothic', sans-serif"
        >
          {{ title }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { headline, title } = defineProps<{
  headline: string
  title: string
}>()
</script>
