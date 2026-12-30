import type { CrealEvent } from '#shared/types/creal'
import type { CollectionItem } from '@dargmuesli/nuxt-vio/shared/types/fetch'

import { TYPICAL_SET_LENGTH_MS } from '#shared/utils/constants'

// Dates are those at the venue, not the visitor's. All events so far took place in Germany, one elsewhere needs a time zone field in Strapi.
const TIME_ZONE = 'Europe/Berlin'

export type EventStatus = 'live' | 'past' | 'upcoming'

export type GigItem = {
  /** e.g. "21 June 2025" */
  date: string
  /** e.g. "2025-06-21" */
  day: string
  end: Date
  id: string
  mix?: MixItem
  start: Date
  /** e.g. "22:45 to 00:15", or only the start when no end is known */
  time: { end?: string; start: string }
}

export type EventItem = {
  city: string
  /** Date of the first set, e.g. "21 June 2025". */
  date: string
  dayOfMonth: string
  gigs: GigItem[]
  id: string
  image?: string
  month: string
  title?: string
  url?: string
  venue?: string
  year: string
}

export const toEventItem = ({
  event,
  imageUrl,
  locale,
}: {
  event: CollectionItem<CrealEvent>
  imageUrl?: string
  locale: string
}): EventItem => {
  const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(getDateLocale(locale), {
      ...options,
      timeZone: TIME_ZONE,
    }).format(date)

  // An event covers whole days, its gigs tell when cReal plays.
  const sets = event.gigs?.length ? event.gigs : [event]
  const gigs = sets
    .map((gig): GigItem => {
      const start = new Date(gig.dateStart)
      const end = gig.dateEnd ? new Date(gig.dateEnd) : undefined
      const time = {
        hour: '2-digit',
        hourCycle: 'h23',
        minute: '2-digit',
      } as const

      return {
        date: format(start, { dateStyle: 'long' }),
        day: new Intl.DateTimeFormat('en-CA', {
          day: '2-digit',
          month: '2-digit',
          timeZone: TIME_ZONE,
          year: 'numeric',
        }).format(start),
        end: end ?? new Date(start.getTime() + TYPICAL_SET_LENGTH_MS),
        id: gig.documentId,
        start,
        time: {
          end: end && format(end, time),
          start: format(start, time),
        },
      }
    })
    .sort((a, b) => a.start.getTime() - b.start.getTime())
  const first = gigs[0]!
  const [city = '', ...venue] = (event.location ?? '').split(', ')

  return {
    city: city.replace(' am Main', ''),
    date: first.date,
    dayOfMonth: first.day.slice(-2),
    gigs,
    id: event.documentId,
    image: imageUrl,
    month: format(first.start, { month: 'short' }).replace('.', ''),
    title: event.title ?? undefined,
    url: event.url ?? undefined,
    venue: venue.join(', ') || undefined,
    year: first.day.slice(0, 4),
  }
}

export const getEventStatus = (event: EventItem, now: Date): EventStatus => {
  if (event.gigs.some(({ end, start }) => start <= now && now < end))
    return 'live'

  return event.gigs.some(({ start }) => now < start) ? 'upcoming' : 'past'
}

/** The set that runs now or comes next. */
export const getNextGig = (event: EventItem, now: Date) =>
  event.gigs.find(({ end }) => now < end)

export const getEventPlace = ({ city, venue }: EventItem) =>
  [city, venue].filter(Boolean).join(', ')
