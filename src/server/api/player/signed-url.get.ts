import { GetObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import {
  createError,
  defineEventHandler,
  getQuery,
  useRuntimeConfig,
  type RequestEvent,
} from 'nuxt/server'

import { useS3 } from '#server/utils/dependencies/aws'
import { useProxy } from '#server/utils/network'

export default defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig()
  const proxy = useProxy(event)
  const getSignedUrlCustom = useGetSignedUrl(event)

  if (runtimeConfig.public.vio.proxy) {
    return proxy(getSignedUrlCustom)
  }

  return getSignedUrlCustom()
})

const useGetSignedUrl = (event: RequestEvent) => {
  const config = useRuntimeConfig()
  const { client: s3 } = useS3(event)

  const { key } = getQuery(event)

  if (!key || Array.isArray(key)) {
    throw createError({ status: 400, statusText: 'Key is undefined or array' })
  }

  return async () =>
    await getSignedUrl(
      s3,
      new GetObjectCommand({
        Bucket: config.public.creal.s3.bucket,
        Key: key,
      }),
      {
        expiresIn: 21600, // 6h
      },
    )
}
