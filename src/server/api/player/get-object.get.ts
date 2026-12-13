import { GetObjectCommand } from '@aws-sdk/client-s3'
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
  const getObject = useGetObject(event)

  if (runtimeConfig.public.vio.proxy) {
    return await proxy(getObject)
  }

  return await getObject()
})

const useGetObject = (event: RequestEvent) => {
  const config = useRuntimeConfig()
  const { client: s3 } = useS3(event)

  const { key } = getQuery(event)

  if (!key || Array.isArray(key)) {
    throw createError({
      status: 400,
      statusText: 'Key is undefined or array',
    })
  }

  return async () => {
    const data = await s3.send(
      new GetObjectCommand({
        Bucket: config.public.creal.s3.bucket,
        Key: key,
      }),
    )

    if (!data.Body) return

    return await data.Body.transformToString()
  }
}
