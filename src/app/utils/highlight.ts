/** Past nights shown with a photo, picked by hand, in the order they appear. */
export const HIGHLIGHTS = [
  {
    id: 'nyyfvb5or0ypx5rgx2x1046x',
    isLarge: true,
    key: 'karlsruhe',
    photo: '/assets/static/images/home/karlsruhe.webp',
  },
  {
    id: 'yjclgnyo08ro93k8pnlzgio9',
    key: 'hamburg',
    photo: '/assets/static/images/home/hamburg.webp',
  },
  {
    id: 'jzgud3x0104yfuv1kwnjjz4t',
    key: 'berlin',
    photo: '/assets/static/images/home/berlin.webp',
  },
  {
    id: 'sawuvc2z22l6f2rrklzfyqyj',
    key: 'potsdam',
    photo: '/assets/static/images/home/potsdam.webp',
  },
  {
    id: 's1snjkulkmtv5vg9l6nw2t9y',
    key: 'cologne',
    photo: '/assets/static/images/home/cologne.webp',
  },
] as const

/** The event worth announcing: the running one, otherwise the soonest to come. */
export const getAnnouncedEvent = (events: EventItem[], now: Date) =>
  events.find((event) => getEventStatus(event, now) === 'live') ??
  events
    .filter((event) => getEventStatus(event, now) === 'upcoming')
    .sort(
      (a, b) =>
        getNextGig(a, now)!.start.getTime() -
        getNextGig(b, now)!.start.getTime(),
    )[0]
