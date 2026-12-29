export interface StrapiImage {
  formats?: Partial<Record<'large' | 'medium' | 'small', { url: string }>>
  url: string
}

export interface CrealGig {
  dateEnd?: string | null
  dateStart: string
  documentId: string
}

export interface CrealEvent {
  dateEnd?: string | null
  dateStart: string
  gigs?: CrealGig[]
  image?: StrapiImage | null
  /** "City, Venue" or only the city. */
  location?: string | null
  title?: string | null
  url?: string | null
}

export interface CrealTestimonial {
  link?: string | null
  name: string
  picture?: StrapiImage | null
  quote: string
  role: string
}
