import { useGetServiceHref } from '@dargmuesli/nuxt-vio/server/utils/networking'
import type { CollectionItem } from '@dargmuesli/nuxt-vio/shared/types/fetch'
import {
  createError,
  defineEventHandler,
  getQuery,
  getRouterParam,
} from 'nuxt/server'

import type { CrealEvent } from '#shared/types/creal'
import { TYPICAL_SET_LENGTH_MS } from '#shared/utils/constants'

// The file name is part of the address, as not every browser reads it from elsewhere.
export default defineEventHandler(async (event) => {
  const getServiceHref = useGetServiceHref({ event })
  const query = new URLSearchParams({
    // Strapi only lets the public read the list, not a single event.
    'filters[documentId][$eq]': getRouterParam(event, 'id') ?? '',
    locale: getQuery(event).locale === 'de' ? 'de' : 'en',
    'populate[gigs]': 'true',
  })
  const response = await fetch(
    `${getServiceHref({ name: 'creal-strapi', path: '/api' })}/events?${query}`,
  )

  if (!response.ok) throw createError({ status: 502 })

  const { data } = (await response.json()) as {
    data: CollectionItem<CrealEvent>[]
  }

  if (!data[0]) throw createError({ status: 404 })

  event.res.headers.set('Content-Type', 'text/calendar; charset=utf-8')

  return toCalendar(data[0])
})

const toCalendar = (event: CollectionItem<CrealEvent>) => {
  const { gigs, location, title, url } = event
  const now = toCalendarTime(new Date())

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//DJ cReal//Events//EN',
    ...(gigs?.length ? gigs : [event]).flatMap(
      ({ dateEnd, dateStart, documentId }) => {
        const start = new Date(dateStart)
        const end = dateEnd
          ? new Date(dateEnd)
          : new Date(start.getTime() + TYPICAL_SET_LENGTH_MS)

        return [
          'BEGIN:VEVENT',
          `UID:${documentId}@creal`,
          `DTSTAMP:${now}`,
          `DTSTART:${toCalendarTime(start)}`,
          `DTEND:${toCalendarTime(end)}`,
          `SUMMARY:${escapeText(['cReal', title ?? location].filter(Boolean).join(', '))}`,
          ...(location ? [`LOCATION:${escapeText(location)}`] : []),
          ...(url ? [`URL:${url}`] : []),
          'END:VEVENT',
        ]
      },
    ),
    'END:VCALENDAR',
    '',
  ].join('\r\n')
}

const toCalendarTime = (date: Date) =>
  date.toISOString().replace(/[-:]|\.\d{3}/g, '')

const escapeText = (text: string) =>
  text.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n')
