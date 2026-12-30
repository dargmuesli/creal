import type { Mix } from '#shared/types/player'

export const OWN_COLLECTION = 'Muesli Mix'

/** The set that the home page presents. */
export const FEATURED_MIX = '2025-06-21 - cReal - House to Acid Techno Mix'

/** Former file names with their current ones, as links to the old ones are around. */
export const RENAMED_MIXES: Record<string, string> = {
  '2017-02-05 - cReal - Muesli-Mix #1': '2017-02-05 - cReal - Trap Nation Mix',
}

export type MixItem = Mix & {
  date?: string
  event?: EventItem
  /** Address without the locale. */
  path: string
  image?: string
  isOwn: boolean
  /** Month name within a year's list, e.g. "June". */
  month?: string
  title: string
  year?: string
}

const toUtcDate = (date: string) => new Date(`${date}T00:00:00Z`)

/**
 * Reads date and title from the file name, which is "2022-05-21 - cReal - Title"
 * for own mixes and "cReal - Title (2020-06)" or "cReal - Title (2020)" for series.
 */
export const toMixItem = (mix: Mix, locale: string): MixItem => {
  const base = {
    ...mix,
    image: mix.fileName.includes('Trap Nation Mix')
      ? '/assets/static/images/trap-nation-mix.jpg'
      : undefined,
    isOwn: mix.collection === OWN_COLLECTION,
    path: getTrackPath(mix.collection, mix.fileName),
  }
  const format = (date: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(getDateLocale(locale), {
      ...options,
      timeZone: 'UTC',
    }).format(toUtcDate(date))

  const own = mix.fileName.match(/^(\d{4})(-\d{2}-\d{2}) - cReal - (.+)$/)

  if (own) {
    return {
      ...base,
      date: format(own[1]! + own[2]!, { dateStyle: 'long' }),
      title: own[3]!.replace(/ @ .+$/, ''), // the venue is shown with the event
      year: own[1],
    }
  }

  const series = mix.fileName.match(/^cReal - (.+) \((\d{4})(-\d{2})?\)$/)

  if (series) {
    const [, name, year, month] = series
    const date = month
      ? format(`${year}${month}-01`, { month: 'long', year: 'numeric' })
      : year

    return {
      ...base,
      date,
      month: month
        ? format(`${year}${month}-01`, { month: 'long' })
        : undefined,
      title: `${name}, ${date}`,
      year,
    }
  }

  return { ...base, title: mix.fileName }
}

/** The day a mix was recorded on, as far as its name tells. */
export const getMixDay = ({ fileName }: Mix) =>
  fileName.match(/^\d{4}-\d{2}-\d{2}/)?.[0]

export const isSameMix = (a: Mix | undefined, b: Mix | undefined): boolean =>
  !!a && !!b && a.collection === b.collection && a.fileName === b.fileName

/** Formats seconds as "1:29:00" or "31:41". */
export const formatDuration = (seconds: number) => {
  const total = Math.max(0, Math.floor(seconds))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor(total / 60) % 60
  const rest = String(total % 60).padStart(2, '0')

  return hours
    ? `${hours}:${String(minutes).padStart(2, '0')}:${rest}`
    : `${minutes}:${rest}`
}

export const formatMegabytes = (bytes: number) =>
  `${Math.round(bytes / 1e6)}\u00A0MB`

/** Index of the song that runs at the given time, or -1 before the first one. */
export const getSongIndex = (
  tracklist: { startSeconds: number }[],
  time: number,
) => tracklist.findLastIndex(({ startSeconds }) => startSeconds <= time)
