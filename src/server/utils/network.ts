import { useGetServiceHref } from '@dargmuesli/nuxt-vio/server/utils/networking'
import { createError, useRuntimeConfig, type RequestEvent } from 'nuxt/server'

export const useProxy = (event: RequestEvent) => {
  const config = useRuntimeConfig()
  const getServiceHref = useGetServiceHref({ event })

  return async <T>(f: () => Promise<T>) => {
    if (config.public.vio.stagingHost) {
      const response = await fetch(
        getServiceHref({ name: 'creal' }) +
          event.url.pathname +
          event.url.search,
      )

      if (!response.ok) {
        throw createError({
          status: response.status,
          statusText: response.statusText,
        })
      }

      return (
        response.headers.get('content-type')?.includes('json')
          ? await response.json()
          : await response.text()
      ) as T
    }

    return await f()
  }
}
