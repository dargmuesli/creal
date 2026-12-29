import type { useGetServiceHref } from '@dargmuesli/nuxt-vio/server/utils/networking'
import { parseURL } from 'ufo'

// The S3 endpoint lives on a third-party domain rather than on a subdomain of this site, so it is not a registered service and has to be assembled by hand.
const crealS3EndpointHost = `${process.env.NUXT_PUBLIC_CREAL_S3_BUCKET}.${parseURL(process.env.NUXT_PUBLIC_CREAL_S3_ENDPOINT).host}`

export const GET_CSP = ({
  getSiteServiceHref,
}: {
  getSiteServiceHref: ReturnType<typeof useGetServiceHref>
}) => {
  // The CSP is enforced by the browser, so every host must be the public one instead of the internal service address.
  const hrefBackend = getSiteServiceHref({
    allowInternal: false,
    name: 'backend',
    path: 'api/',
  })
  const hrefS3 = `https://${crealS3EndpointHost}`
  const hrefStrapi = getSiteServiceHref({
    allowInternal: false,
    name: 'creal-strapi',
  })

  return {
    // creal
    'connect-src': [
      hrefBackend, // contact form
      hrefStrapi,
    ],
    'font-src': ["'self'"], // og-image
    'form-action': ["'self'"],
    'img-src': [
      hrefStrapi, // photos
    ],
    'media-src': [
      hrefS3, // mixes and videos
    ],
    'report-to': 'sentry',
    'style-src': [
      "'unsafe-inline'", // TODO: remove when the Nuxt loading indicator works without it
    ],
  }
}
