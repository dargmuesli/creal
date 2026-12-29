import { ListObjectsV2Command, type S3Client } from '@aws-sdk/client-s3'

import { PLAYER_PREFIX } from '#shared/utils/constants'

/** Lists the size of every file that belongs to the player, by key. */
export const listFiles = async ({
  bucket,
  s3,
}: {
  bucket: string
  s3: S3Client
}) => {
  const sizes = new Map<string, number>()
  let continuationToken: string | undefined

  do {
    const data = await s3.send(
      new ListObjectsV2Command({
        Bucket: bucket,
        ContinuationToken: continuationToken,
        Prefix: PLAYER_PREFIX,
      }),
    )

    for (const { Key, Size } of data.Contents ?? []) {
      if (Key) sizes.set(Key, Size ?? 0)
    }

    continuationToken = data.NextContinuationToken
  } while (continuationToken)

  return sizes
}
