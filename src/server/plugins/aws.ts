import { S3Client } from '@aws-sdk/client-s3'
import { DARGSTACK_SECRET_UNUSED_THIRD_PARTY } from '@dargmuesli/nuxt-vio/server/utils/dependencies/dargstack'
import { consola } from 'consola'
import { definePlugin } from 'nitro'
import { useRuntimeConfig, type RequestEvent } from 'nuxt/server'

export default definePlugin((nitroApp) => {
  const runtimeConfig = useRuntimeConfig()

  if (!runtimeConfig.creal.s3.accessKey.id) {
    ;(import.meta.dev ? consola.warn : consola.error)(
      'AWS access key id is not set',
    )
    return
  }

  if (
    runtimeConfig.creal.s3.accessKey.id === DARGSTACK_SECRET_UNUSED_THIRD_PARTY
  ) {
    consola.warn(
      'AWS access key id not set in stack as provided by third party',
    )
    return
  }

  if (!runtimeConfig.creal.s3.accessKey.secret) {
    ;(import.meta.dev ? consola.warn : consola.error)(
      'AWS secret access key is not set',
    )
    return
  }

  if (
    runtimeConfig.creal.s3.accessKey.secret ===
    DARGSTACK_SECRET_UNUSED_THIRD_PARTY
  ) {
    consola.warn(
      'AWS secret access key not set in stack as provided by third party',
    )
    return
  }

  const s3 = new S3Client({
    credentials: {
      accessKeyId: runtimeConfig.creal.s3.accessKey.id,
      secretAccessKey: runtimeConfig.creal.s3.accessKey.secret,
    },
    endpoint: runtimeConfig.public.creal.s3.endpoint, // can't use minio as signed url is not publicly resolvable
    region: runtimeConfig.public.creal.s3.region,
  })

  nitroApp.hooks.hook('request', (event) => {
    ;(event as RequestEvent).context.$s3 = s3
  })
})
