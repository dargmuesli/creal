export interface TrackListItem {
  artistName: string
  songName: string
  startSeconds: number
}

/** The JSON file that can lie next to a mix in the storage. */
export interface MixMeta {
  audioLength?: number
  sound?: string
  tracklist?: TrackListItem[]
  /** Who filmed the set. */
  videoBy?: string
  /** Who made the visuals. */
  visualsBy?: string
}

export interface MixVideo {
  height: number
  key: string
}

export interface Mix {
  /** The storage folder, which is also the first part of the mix's address. */
  collection: string
  duration?: number
  fileName: string
  fileSize: number
  hasTracklist: boolean
  sound?: string
  /** Who filmed the set. */
  videoBy?: string
  videos: MixVideo[]
  /** Who made the visuals. */
  visualsBy?: string
}

export type PlayerMode = 'audio' | 'video'

/**
 * - `idle`: chosen, but nothing is loaded yet, e.g. after a reload
 * - `blocked`: the browser wants a tap before it plays
 */
export type PlayerStatus =
  'blocked' | 'failed' | 'idle' | 'loading' | 'paused' | 'playing'
