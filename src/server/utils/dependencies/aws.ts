import type { RequestEvent } from 'nuxt/server'

import { throwError } from '#server/utils/error'

export const useS3 = (event: RequestEvent) => {
  const s3 = event.context.$s3

  if (!s3)
    return throwError({
      status: 500,
      statusText: 'Event context is missing S3 data',
    })

  return {
    client: s3,
  }
}
