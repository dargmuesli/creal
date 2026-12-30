import { VIO_NUXT_BASE_CONFIG } from '@dargmuesli/nuxt-vio/node/static/index.ts'
import { defu } from 'defu'

import {
  PRODUCTION_HOST,
  SENTRY_COOKIE_ID,
  SITE_NAME,
} from './shared/utils/constants.ts'

export default defineNuxtConfig(
  defu(
    {
      css: ['~/assets/css/creal.css'],
      extends: ['@dargmuesli/nuxt-vio'],
      modules: ['@nuxt/fonts', '@nuxt/scripts'],
      routeRules: Object.fromEntries(
        ['', '/de'].flatMap((prefix) => [
          ...['/faq', '/suggestions', '/testimonials'].map((path) => [
            prefix + path,
            { redirect: { status: 301, to: prefix || '/' } },
          ]),
          [
            `${prefix}/mixes`,
            { redirect: { status: 301, to: `${prefix}/sets` } },
          ],
          [
            `${prefix}/mixes/**`,
            { redirect: { status: 301, to: `${prefix}/sets/**` } },
          ],
        ]),
      ),
      runtimeConfig: {
        creal: {
          s3: {
            accessKey: {
              id: '',
              secret: '',
            },
          },
        },
        public: {
          creal: {
            s3: {
              bucket: 'sutin',
              endpoint:
                'https://f00135e2a8cc575a4bc4817c9521fe71.eu.r2.cloudflarestorage.com',
              region: 'auto',
            },
          },
          turnstile: {
            siteKey: '0x4AAAAAAAQiMSbON1vdesv0',
          },
          vio: {
            proxy: true,
          },
        },
      },
      vite: {
        optimizeDeps: {
          include: ['@dargmuesli/nuxt-vio/shared/utils/constants'],
        },
      },

      // modules
      colorMode: {
        persistOnLoad: false, // there is only one look to remember
        preference: 'dark',
      },
      cookieControl: {
        cookies: {
          necessary: [],
          optional: [
            { id: SENTRY_COOKIE_ID, name: 'Sentry' }, // has vio start it with consent only
          ],
        },
        isControlButtonEnabled: false,
        isCssEnabled: false, // CrConsent draws the dialog
      },
      fonts: {
        families: [
          {
            name: 'Inter',
            weights: [600, 700],
            global: true,
            formats: ['ttf'],
          },
          { name: 'Instrument Sans', provider: 'google', weights: ['400 700'] },
          { name: 'League Gothic', provider: 'google', weights: [400] },
        ],
      },
      gtag: {
        id: 'G-K4R41W62BR',
      },
      security: {
        headers: {
          contentSecurityPolicy: {
            // 'require-trusted-types-for': "'script'", // untested with the Video.js player (test in Chrome!)
          },
        },
      },
      seo: {
        canonicalLowercase: false, // mix paths are case-sensitive S3 keys, so a lowercased canonical points at a 404
      },
      site: {
        identity: {
          type: 'Person',
        },
        twitter: '@dargmuesli',
      },
      sitemap: {
        // Mixes come from S3, not Nuxt pages, and change independently of
        // deploys, so they're resolved by this source at runtime rather
        // than baked in at build time (which `zeroRuntime` would require).
        exclude: ['/player'], // only redirects legacy links to /sets
        sources: ['/api/__sitemap__/mixes'],
        zeroRuntime: false,
      },
      skewProtection: {}, // vio disables it, the dockerfile carries its storage from image to image

      $production: {
        security: {
          headers: {
            crossOriginEmbedderPolicy: 'require-corp', // breaks nuxt devtools
          },
        },
      },
    },
    VIO_NUXT_BASE_CONFIG({
      services: {
        backend: { hasSubdomain: true, port: 3000 },
        creal: { hasSubdomain: true, port: 3000 },
        'creal-strapi': { hasSubdomain: true, port: 1337 },
      },
      siteName: SITE_NAME,
      stagingHost: PRODUCTION_HOST,
    }),
  ),
)
