import type { useGetServiceHref } from '@dargmuesli/nuxt-vio/server/utils/networking'
import { defu } from 'defu'
import { useRuntimeConfig } from 'nuxt/server'
import { parseURL } from 'ufo'

// The S3 endpoint lives on a third-party domain rather than on a subdomain of this site, so it is not a registered service and has to be assembled by hand.
const crealS3EndpointHost = `${process.env.NUXT_PUBLIC_CREAL_S3_BUCKET}.${parseURL(process.env.NUXT_PUBLIC_CREAL_S3_ENDPOINT).host}`

export const GET_CSP = ({
  getSiteServiceHref,
}: {
  getSiteServiceHref: ReturnType<typeof useGetServiceHref>
}) => {
  const sentryConfig = useRuntimeConfig().public.sentry

  // The CSP is enforced by the browser, so every host must be the public one instead of the internal service address.
  const hrefBackend = getSiteServiceHref({
    allowInternal: false,
    name: 'backend',
    path: 'api/',
  })
  const hrefPostgraphile = getSiteServiceHref({
    allowInternal: false,
    name: 'creal-postgraphile',
  })
  const hrefS3 = `https://${crealS3EndpointHost}`
  const hrefStrapi = getSiteServiceHref({
    allowInternal: false,
    name: 'creal-strapi',
  })

  return defu(
    {
      // creal
      'connect-src': [
        hrefBackend, // contact form
        hrefPostgraphile,
        hrefStrapi,
      ],
      'font-src': ["'self'"], // og-image
      'form-action': ["'self'"],
      'img-src': [
        hrefStrapi,
        hrefS3, // playlist cover
      ],
      'media-src': [
        hrefS3, // music
      ],
      'report-to': 'sentry',
      // Cloudflare injects an inline script for its JavaScript detections and only takes over the nonce from `script-src`, not from `script-src-elem`.
      'script-src': ["'nonce-{{nonce}}'"],
      'style-src': [
        "'unsafe-inline'", // TODO: remove when Nuxt loading indicator and headlessui (Dialog) work without it
      ],
      'worker-src': ["'self'"], // skew protection's service worker
    },
    {
      // Sentry (vio only wires this in automatically for static builds)
      ...(sentryConfig.host && sentryConfig.project.id
        ? {
            'connect-src': [
              `https://${sentryConfig.host}/api/${sentryConfig.project.id}/envelope/`,
            ],
            'worker-src': ['blob:'],
          }
        : {}),
    },
  )
}
