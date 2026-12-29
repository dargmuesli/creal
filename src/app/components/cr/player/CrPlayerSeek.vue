<template>
  <input
    :aria-label="t('position')"
    :aria-valuetext="formatDuration(store.time)"
    class="seek"
    :max="Math.floor(store.duration)"
    min="0"
    :style="{
      '--progress': `${store.duration ? (store.time / store.duration) * 100 : 0}%`,
    }"
    type="range"
    :value="Math.floor(store.time)"
    @input="seek(Number(($event.target as HTMLInputElement).value))"
  />
</template>

<script setup lang="ts">
const store = usePlayerStore()
const { seek } = usePlayer()
const { t } = useI18n()
</script>

<i18n lang="yaml">
de:
  position: Position im Mix
en:
  position: Position in the mix
</i18n>

<style scoped>
/* stylelint-disable plugin/no-unsupported-browser-features */
.seek {
  --track: linear-gradient(
    to right,
    var(--color-creal) var(--progress),
    #6a6a66 var(--progress)
  );

  appearance: none;
  background: none;
  cursor: pointer;
  height: 1.5rem;
  width: 100%;
}

.seek::-webkit-slider-runnable-track {
  background: var(--track);
  height: 4px;
}

.seek::-moz-range-track {
  background: var(--track);
  height: 4px;
}

.seek::-webkit-slider-thumb {
  appearance: none;
  background: var(--color-creal);
  border-radius: 50%;
  height: 18px;
  margin-top: -7px;
  width: 18px;
}

.seek::-moz-range-thumb {
  background: var(--color-creal);
  border: 0;
  border-radius: 50%;
  height: 18px;
  width: 18px;
}
</style>
