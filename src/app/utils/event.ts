import type { CrealEvent, CrealGig } from '#shared/types/creal'

type DateRange = Pick<CrealGig, 'dateEnd' | 'dateStart'>

/**
 * The time span covering an event and all of its gigs. A gig can lie outside
 * of the event's own dates, e.g. after midnight following the last day.
 */
export const getEventRange = ({
  event,
  gigs,
}: {
  event: DateRange
  gigs: DateRange[]
}): DateRange => {
  if (!gigs.length) return event

  const getTime = (date: string) => new Date(date).getTime()
  const ranges = [event, ...gigs]

  return {
    dateEnd: new Date(
      Math.max(
        ...ranges.map(({ dateEnd, dateStart }) =>
          getTime(dateEnd ?? dateStart),
        ),
      ),
    ).toISOString(),
    dateStart: new Date(
      Math.min(...ranges.map(({ dateStart }) => getTime(dateStart))),
    ).toISOString(),
  }
}

/**
 * Formats the calendar days of an event, e.g. "Jun 19 – 22, 2025".
 */
export const formatEventDays = ({
  event,
  locale,
}: {
  event: Pick<CrealEvent, 'dateEnd'> & Pick<CrealGig, 'dateStart'>
  locale: string
}) => {
  const start = new Date(event.dateStart)

  // Days are those at the venue, not the visitor's. All events so far took
  // place in Germany, one elsewhere needs a time zone field in Strapi.
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeZone: 'Europe/Berlin',
  }).formatRange(start, event.dateEnd ? new Date(event.dateEnd) : start)
}
