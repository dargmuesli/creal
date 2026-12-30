import { defineCachedHandler } from 'nitro/cache'
import { useRuntimeConfig, type RequestEvent } from 'nuxt/server'
import type { SitemapUrl } from '#sitemap/types'

import { useS3 } from '#server/utils/dependencies/aws'
import { listFiles } from '#server/utils/storage'
import { PLAYER_PREFIX } from '#shared/utils/constants'

import { getTrackPath } from '../../../app/utils/player-route'

export default defineCachedHandler(
  async (event): Promise<SitemapUrl[]> => {
    const { client: s3 } = useS3(event as RequestEvent)
    const files = await listFiles({
      bucket: useRuntimeConfig().public.creal.s3.bucket,
      s3,
    })

    return [...files.keys()].flatMap((key) => {
      const match = key
        .slice(PLAYER_PREFIX.length)
        .match(/^(.+)\/([^/]+)\.mp3$/)

      return match
        ? {
            loc: getTrackPath(match[1]!, match[2]!),
            _encoded: true,
            _i18nTransform: true,
          }
        : []
    })
  },
  // Mixes are added rarely, so this is kept longer than the sitemap itself.
  { getKey: () => 'urls', maxAge: 60 * 60 * 24, name: 'sitemap-mixes' },
)
