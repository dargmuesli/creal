<template>
  <ol>
    <li v-for="(song, index) in tracklist" :key="index">
      <button
        :aria-current="index === currentIndex ? 'true' : undefined"
        class="border-line grid w-full grid-cols-[4.5rem_1fr] items-baseline gap-4 border-t px-4 py-3 text-left focus-visible:-outline-offset-3"
        :class="index === currentIndex ? 'surface-paper' : 'hover:bg-raised'"
        type="button"
        @click="emit('jump', song.startSeconds)"
      >
        <span
          class="small"
          :class="index === currentIndex ? 'text-mute-dark' : 'text-mute'"
        >
          {{ formatDuration(song.startSeconds) }}
        </span>
        <span>
          <b>{{ song.songName }}</b>
          <span
            class="small block"
            :class="index === currentIndex ? 'text-mute-dark' : 'text-mute'"
          >
            {{ song.artistName }}
          </span>
        </span>
      </button>
    </li>
  </ol>
</template>

<script setup lang="ts">
import type { TrackListItem } from '#shared/types/player'

const { time = undefined, tracklist } = defineProps<{
  /** Position of the mix, if it is the one in the player. */
  time?: number
  tracklist: TrackListItem[]
}>()
const emit = defineEmits<{ jump: [time: number] }>()

const currentIndex = computed(() =>
  time === undefined ? -1 : getSongIndex(tracklist, time),
)
</script>
