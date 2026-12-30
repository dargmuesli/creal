<template>
  <section class="py-16 md:py-30">
    <div class="site-width">
      <h2 class="title-2 mb-8">{{ t('title') }}</h2>
      <div class="grid gap-12 md:grid-cols-3 md:gap-x-6 md:gap-y-8">
        <figure v-for="host in hosts" :key="host.id">
          <img
            :alt="t('portrait', { name: host.name })"
            class="block aspect-4/5 w-full object-cover grayscale"
            height="1000"
            loading="lazy"
            :src="host.photo"
            width="800"
          />
          <blockquote
            class="font-display mt-4.5 text-4xl leading-[1.04] text-balance md:mt-5.5 md:text-[2.125rem] lg:text-[2.75rem]"
          >
            {{ host.quote }}
          </blockquote>
          <figcaption class="small mt-3.5 flex flex-col items-start">
            <a
              v-if="host.link"
              class="pt-2.5 pb-1 underline underline-offset-4"
              :href="host.link"
              is-external-icon-disabled
              rel="noopener"
              target="_blank"
            >
              <b>{{ host.name }}</b>
            </a>
            <b v-else class="pt-2.5 pb-1">{{ host.name }}</b>
            <span class="text-mute">{{ host.role }}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { t } = useI18n()
const { data: testimonials } = await useTestimonials()

// The quotes are shortened by hand from the long ones in Strapi. Name, role and link follow Strapi.
const hosts = computed(() =>
  [
    {
      id: 'zalxlc8040iusxoc8cb3deeb',
      name: 'Annika Wiesner',
      photo: '/assets/static/images/home/annika.webp',
      quote: t('annikaQuote'),
      role: t('annikaRole'),
    },
    {
      id: 'ug8cz4adz3qqbtts6igbu5d9',
      name: 'Daniel Huhn',
      photo: '/assets/static/images/home/daniel.webp',
      quote: t('danielQuote'),
      role: t('privateHost'),
    },
    {
      id: 'ws0qazwxd2p94o6ic1v61md9',
      name: 'Alex Steckler',
      photo: '/assets/static/images/home/alex.webp',
      quote: t('alexQuote'),
      role: t('privateHost'),
    },
  ].map((host) => {
    const entry = testimonials.value?.find(
      ({ documentId }) => documentId === host.id,
    )

    return {
      ...host,
      link: entry?.link,
      name: entry?.name ?? host.name,
      role: entry?.role ?? host.role,
    }
  }),
)
</script>

<i18n lang="yaml">
de:
  alexQuote: „Auf der Suche nach DJs denke ich direkt an cReal. Viele gemeinsame Parties zu veranstalten war jedes Mal eine tolle Erfahrung.“
  annikaQuote: „Er ging super flexibel mit jeglicher Stimmung um und spielte die dazu passende Musik. Wir hatten echt viel Spaß dabei!“
  annikaRole: Organisatorin eines Abiballs
  danielQuote: „Es sind mehrere Leute zu mir gekommen und haben sich dafür bedankt, dass cReal aufgelegt hat.“
  portrait: Porträt von {name}
  privateHost: Privater Gastgeber
  title: Das sagen Gastgeber
en:
  alexQuote: “Looking for DJs I think of cReal first. Hosting many parties together has always been a great experience.”
  annikaQuote: “He was super flexible with any mood and played the right music. We really had a lot of fun!”
  annikaRole: Organizer of a graduation ball
  danielQuote: “Several people came up to me and thanked me for having cReal perform.”
  portrait: Portrait of {name}
  privateHost: Private host
  title: What hosts say
</i18n>
