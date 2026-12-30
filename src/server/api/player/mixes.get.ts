import { GetObjectCommand, type S3Client } from '@aws-sdk/client-s3'
import { consola } from 'consola'
import { defineCachedHandler } from 'nitro/cache'
import { useRuntimeConfig, type RequestEvent } from 'nuxt/server'

import { useS3 } from '#server/utils/dependencies/aws'
import { useProxy } from '#server/utils/network'
import { listFiles } from '#server/utils/storage'
import type { Mix, MixMeta } from '#shared/types/player'
import { PLAYER_PREFIX } from '#shared/utils/constants'

// Reading every mix's metadata takes dozens of requests to the storage, so the result is shared between visitors.
export default defineCachedHandler(
  async (event) => {
    const getMixes = () => fetchMixes(event as RequestEvent)

    return useRuntimeConfig().public.vio.proxy
      ? await useProxy(event as RequestEvent)(getMixes)
      : await getMixes()
  },
  // One key, as requests from the server's own rendering would otherwise keep a second list that can differ.
  { getKey: () => 'mixes', maxAge: 60 * 10, swr: true },
)

const fetchMixes = async (event: RequestEvent): Promise<Mix[]> => {
  const bucket = useRuntimeConfig().public.creal.s3.bucket
  const { client: s3 } = useS3(event)
  const sizes = await listFiles({ bucket, s3 })

  const mixes = await Promise.all(
    [...sizes]
      .filter(([key]) => key.endsWith('.mp3'))
      .map(async ([key, fileSize]): Promise<Mix | undefined> => {
        const base = key.slice(0, -'.mp3'.length)
        const path = base.slice(PLAYER_PREFIX.length)
        const separatorIndex = path.lastIndexOf('/')

        // Mixes are addressed as folder and name.
        if (separatorIndex < 0) return

        const meta = sizes.has(`${base}.json`)
          ? await fetchMeta({ bucket, key: `${base}.json`, s3 })
          : undefined

        return {
          collection: path.slice(0, separatorIndex),
          duration: meta?.audioLength,
          fileName: path.slice(separatorIndex + 1),
          fileSize,
          hasTracklist: !!meta?.tracklist?.length,
          sound: meta?.sound,
          videoBy: meta?.videoBy,
          videos: [1080, 720]
            .map((height) => ({ height, key: `${base}.${height}p.mp4` }))
            .filter(({ key }) => sizes.has(key)),
          visualsBy: meta?.visualsBy,
        }
      }),
  )

  return mixes
    .filter((mix) => !!mix)
    .sort((a, b) =>
      getSortKey(b.fileName).localeCompare(getSortKey(a.fileName)),
    )
}

// Names carry their date in different places: "2022-05-21 - cReal - …" and "cReal - … (2020-06)".
const getSortKey = (fileName: string) =>
  fileName.match(/\d{4}(-\d{2}){0,2}/)?.[0] ?? ''

const fetchMeta = async ({
  bucket,
  key,
  s3,
}: {
  bucket: string
  key: string
  s3: S3Client
}) => {
  try {
    const data = await s3.send(
      new GetObjectCommand({ Bucket: bucket, Key: key }),
    )

    return data.Body
      ? (JSON.parse(await data.Body.transformToString()) as MixMeta)
      : undefined
  } catch (error) {
    // A mix without its metadata is still worth listing.
    consola.error(`Could not read ${key}`, error)
  }
}
