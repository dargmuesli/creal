import type {
  CrealEvent,
  CrealTestimonial,
  StrapiImage,
} from '#shared/types/creal'
import type { Mix } from '#shared/types/player'
import type { CollectionItem } from '@dargmuesli/nuxt-vio/shared/types/fetch'

const useStrapiCollection = <T>(
  path: string,
  query: Record<string, string>,
) => {
  const { locale } = useI18n({ useScope: 'global' })
  const strapiFetch = useStrapiFetch({ name: 'creal-strapi' })

  return useAsyncData(
    `strapi-${path}-${locale.value}`,
    async () =>
      (
        await strapiFetch<{ data: CollectionItem<T>[] }>(path, {
          query: {
            locale: locale.value,
            'pagination[pageSize]': '100',
            ...query,
          },
        })
      ).data,
  )
}

export const useStrapiImageUrl = () => {
  const getServiceHref = useGetServiceHref()
  const host = getServiceHref({ allowInternal: false, name: 'creal-strapi' })

  return (image: StrapiImage | null | undefined, size: 'large' | 'medium') =>
    image ? host + (image.formats?.[size]?.url ?? image.url) : undefined
}

/**
 * Loads all events and mixes, and links each recording to the night it was made at.
 * Neither failing makes the page fail, the errors are there to be shown.
 */
export const useCatalog = async () => {
  const { locale } = useI18n({ useScope: 'global' })
  const getImageUrl = useStrapiImageUrl()

  const [eventsData, mixesData] = await Promise.all([
    useStrapiCollection<CrealEvent>('/events', {
      'populate[gigs]': 'true',
      'populate[image]': 'true',
      sort: 'dateStart:desc',
    }),
    // Lazy on the client only, so a slow storage does not hold back navigation.
    useAsyncData('mixes', () => $fetch<Mix[]>('/api/player/mixes'), {
      lazy: import.meta.client,
    }),
  ])

  const linked = computed(() => {
    const mixes = (mixesData.data.value ?? []).map((mix) =>
      toMixItem(mix, locale.value),
    )
    const events = (eventsData.data.value ?? [])
      .map((event) =>
        toEventItem({
          event,
          imageUrl: getImageUrl(event.image, 'medium'),
          locale: locale.value,
        }),
      )
      .sort((a, b) => b.gigs[0]!.start.getTime() - a.gigs[0]!.start.getTime())

    for (const event of events) {
      for (const gig of event.gigs) {
        const mix = mixes.find((mix) => getMixDay(mix) === gig.day)

        if (!mix) continue

        gig.mix = mix
        mix.event = event
        mix.image = event.image
      }
    }

    const featured = mixes.find(({ fileName }) => fileName === FEATURED_MIX)

    if (featured) featured.image = '/assets/static/images/home/set.webp'

    return { events, mixes }
  })

  return {
    events: computed(() => linked.value.events),
    eventsError: eventsData.error,
    eventsRefresh: eventsData.refresh,
    mixes: computed(() => linked.value.mixes),
    mixesError: mixesData.error,
    mixesRefresh: mixesData.refresh,
  }
}

export const useTestimonials = () =>
  useStrapiCollection<CrealTestimonial>('/testimonials', {
    'populate[picture]': 'true',
  })
