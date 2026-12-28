import { VIO_NUXT_BASE_CONFIG } from '@dargmuesli/nuxt-vio/node/static/index.ts'
import { defu } from 'defu'

import { SITE_NAME, PRODUCTION_HOST } from './shared/utils/constants.ts'

export default defineNuxtConfig(
  defu(
    {
      css: ['~/assets/css/creal.css'],
      extends: ['@dargmuesli/nuxt-vio'],
      modules: ['@nuxt/fonts', '@nuxt/scripts'],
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
      vue: {
        compilerOptions: {
          isCustomElement: (tag) =>
            ['audio-neutral-skin', 'audio-player'].includes(tag),
        },
      },
      vite: {
        optimizeDeps: {
          include: [
            '@dargmuesli/nuxt-vio/shared/utils/constants',
            '@headlessui/vue',
            '@heroicons/vue/24/outline',
            '@urql/core',
            '@urql/devtools',
            '@urql/exchange-graphcache',
            '@urql/exchange-graphcache/default-storage',
            '@urql/vue',
            '@videojs/html/audio/neutral-skin',
            '@videojs/html/audio/player',
            '@vuelidate/core',
            '@vuelidate/validators',
            'clsx',
            'html-to-text',
            'lodash-es',
            'marked',
            'pretty-bytes',
            'tailwind-merge',
          ],
        },
      },

      // modules
      colorMode: {
        preference: 'dark',
      },
      cookieControl: {
        isControlButtonEnabled: false,
      },
      fonts: {
        families: [
          {
            name: 'Inter',
            weights: [600, 700],
            global: true,
            formats: ['ttf'],
          },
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
        exclude: ['/player'], // only redirects legacy links to /mixes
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
        'creal-postgraphile': { hasSubdomain: true, port: 5000 },
        'creal-strapi': { hasSubdomain: true, port: 1337 },
      },
      siteName: SITE_NAME,
      stagingHost: PRODUCTION_HOST,
    }),
  ),
)
