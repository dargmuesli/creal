import { consola } from 'consola'
import { createError } from 'nuxt/server'
import type { NuxtError } from 'nuxt/app'

export const throwError = (
  error: Partial<NuxtError> & Required<Pick<NuxtError, 'status'>>,
) => {
  consola.error(error)
  throw createError({
    ...error,
    fatal: true,
  })
}
