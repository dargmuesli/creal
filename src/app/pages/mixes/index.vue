<template>
  <div class="site-width py-20">
    <h1 class="title-1">mixes/index</h1>
    <div class="h-40" /><CrMixVideo v-if="mixes[1]" :mix="mixes[1]" :queue="mixes" /><div class="h-60" /><CrMixRow v-for="m in mixes" :key="m.path" :mix="m" :queue="mixes" />
    <p v-for="e in events" :key="e.id">
      {{ e.date }} {{ getEventPlace(e) }} {{ e.title }}
      {{
        e.gigs.map(
          (g) => g.date + g.time.start + g.time.end + (g.mix?.title ?? ''),
        )
      }}
    </p>
  </div>
</template>
<script setup lang="ts">
const { mixes, events } = await useCatalog()
</script>
