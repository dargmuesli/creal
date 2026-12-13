import type { PlayerData } from '#shared/types/player'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useStore = defineStore('creal', () => {
  const playerData: PlayerData = {
    currentPlaylist: ref(),
    currentPlaylistPath: ref(),
    currentTrack: ref(),
    isPaused: ref(true),
    isVisible: ref(false),
    sourceUrl: ref(),
  }

  return {
    playerData,
  }
})
