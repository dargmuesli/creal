import { ListObjectsV2Command } from '@aws-sdk/client-s3'
import { defineCachedHandler } from 'nitro/cache'
import { useRuntimeConfig, type RequestEvent } from 'nuxt/server'
import type { SitemapUrl } from '#sitemap/types'

import { PLAYER_PREFIX } from '#shared/utils/constants'
import { useS3 } from '#server/utils/dependencies/aws'

import {
  getCollectionPath,
  getTrackPath,
} from '../../../app/utils/player-route'

const toSitemapUrl = (loc: string): SitemapUrl => ({
  // encodeURIComponent keeps "'", which the XML output escapes to "&apos;",
  // and crawlers have requested that entity literally, getting a 404.
  loc: loc.replaceAll("'", '%27'),
  _encoded: true,
  _i18nTransform: true,
})

const listPlaylistLevel = async ({
  bucket,
  event,
  playlistPath,
}: {
  bucket: string
  event: RequestEvent
  playlistPath: string | undefined
}) => {
  const { client: s3 } = useS3(event)
  const prefix = PLAYER_PREFIX + (playlistPath ? `${playlistPath}/` : '')
  const collectionPaths: string[] = []
  const trackNames: string[] = []
  let continuationToken: string | undefined

  do {
    const data = await s3.send(
      new ListObjectsV2Command({
        Bucket: bucket,
        ContinuationToken: continuationToken,
        Delimiter: '/',
        Prefix: prefix,
      }),
    )

    for (const commonPrefix of data.CommonPrefixes ?? []) {
      const key = commonPrefix.Prefix

      if (!key) continue

      collectionPaths.push(key.slice(PLAYER_PREFIX.length, -1))
    }

    for (const content of data.Contents ?? []) {
      const key = content.Key

      if (!key) continue

      const match = key.slice(prefix.length).match(/^(.+)\.mp3$/)

      if (match?.[1]) trackNames.push(match[1])
    }

    continuationToken = data.NextContinuationToken
  } while (continuationToken)

  return { collectionPaths, trackNames }
}

const fetchMixSitemapUrls = async (
  event: RequestEvent,
): Promise<SitemapUrl[]> => {
  const bucket = useRuntimeConfig().public.creal.s3.bucket
  const urls = [toSitemapUrl(getCollectionPath())]
  const playlistPathQueue: (string | undefined)[] = [undefined]

  for (let i = 0; i < playlistPathQueue.length; i++) {
    const playlistPath = playlistPathQueue[i]
    const { collectionPaths, trackNames } = await listPlaylistLevel({
      bucket,
      event,
      playlistPath,
    })

    // Collections are left out: the sitemap module strips their trailing
    // slash, so every entry would be a redirect. They are linked from /mixes.
    playlistPathQueue.push(...collectionPaths)

    for (const trackName of trackNames) {
      urls.push(toSitemapUrl(getTrackPath(playlistPath, trackName)))
    }
  }

  return urls
}

// The S3 bucket is crawled recursively (one request per collection level),
// so this is cached independently of and longer than the sitemap module's
// own `cacheMaxAgeSeconds`. Mixes are added infrequently, and this avoids
// re-crawling the whole tree every time the sitemap cache itself expires.
export default defineCachedHandler(fetchMixSitemapUrls, {
  getKey: () => 'urls',
  maxAge: 60 * 60 * 24, // 1 day
  name: 'sitemap-mixes',
})
