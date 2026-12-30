import type { PlayerMode } from '#shared/types/player'

// Persists the playback position of the current track so a page reload can
// resume where the user left off. Client-only: every access is guarded so
// nothing touches storage during server rendering.
const STORAGE_KEY = 'creal:playback-position'

export interface PlaybackPosition {
  mode?: PlayerMode
  trackKey: string
  time: number
}

const readStored = (): PlaybackPosition | undefined => {
  if (!import.meta.client) return

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)

    return raw ? (JSON.parse(raw) as PlaybackPosition) : undefined
  } catch {
    // Corrupt or unreadable storage is treated as "no saved position".
    return undefined
  }
}

const writeStored = (value: PlaybackPosition): void => {
  if (!import.meta.client) return

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  } catch {
    // Storage can be unavailable (private browsing, quota); dropping the
    // position is acceptable, so ignore.
  }
}

const removeStored = (): void => {
  if (!import.meta.client) return

  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore, as above
  }
}

// Returns the full saved playback state (which track, and where in it), or
// undefined when nothing is saved.
export const readSavedPlayback = (): PlaybackPosition | undefined =>
  readStored()

export const writePlaybackPosition = (position: PlaybackPosition): void => {
  if (!Number.isFinite(position.time) || position.time < 0) return

  writeStored(position)
}

export const clearPlaybackPosition = (): void => {
  removeStored()
}
