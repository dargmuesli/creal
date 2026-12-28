<template>
  <div class="container mx-auto">
    <section>
      <VioLayoutBreadcrumbs :prefixes="breadcrumbPrefixes">
        {{ currentLabel }}
      </VioLayoutBreadcrumbs>
      <div v-if="isLoading" class="text-center">
        <VioLoaderIndicatorSpinner class="m-auto h-32 w-32" />
        {{ t('globalStatusLoading') }}
      </div>
      <div v-else-if="playlistData">
        <ul
          v-if="playlistData.collections.length"
          class="flex flex-col flex-wrap items-center gap-4 md:flex-row"
        >
          <li
            v-for="collection in playlistData.collections"
            :key="collection.name"
          >
            <VioLink
              class="block"
              :is-colored="false"
              :title="collection.name"
              :to="getPlaylistLink(collection.name)"
            >
              <CrPlayerPlaylist
                class="h-full"
                :playlist="collection"
                :playlist-path="resolvedPlaylistPath"
              />
            </VioLink>
          </li>
        </ul>
        <ul v-if="playlistData.items.length" class="flex flex-col gap-4">
          <CrPlayerPlaylistItem
            v-for="playlistItem of playlistData.items"
            :key="playlistItem.fileName"
            :is-current="
              resolvedPlaylistPath === store.playerData.currentPlaylistPath &&
              store.playerData.currentTrack &&
              playlistItem.fileName === store.playerData.currentTrack.fileName
            "
            :playlist-item="playlistItem"
            @download="download(playlistItem, resolvedPlaylistPath)"
            @play="
              play(playlistItem, resolvedPlaylistPath, false, playlistData)
            "
            @share="share(playlistItem, resolvedPlaylistPath)"
          />
        </ul>
        <div
          v-if="!playlistData.collections.length && !playlistData.items.length"
          class="text-center"
        >
          {{ t('itemsNone') }}
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { withoutTrailingSlash } from 'ufo'

import type { Playlist } from '#shared/types/player'

const store = useStore()
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { play, download, share } = usePlayer()
// Captured synchronously: navigateTo() needs the Nuxt app context, which
// is only implicitly available before the first `await` — init() calls it
// after awaiting a fetch, so it must be restored explicitly.
const nuxtApp = useNuxtApp()

// data
const isLoading = ref(false)
const resolvedPlaylistPath = ref<string>()
// The playlist this page displays. Kept local on purpose: the store's
// currentPlaylist is the player's playback context and must not be driven
// by navigation.
const playlistData = ref<Playlist>()
const title = computed(() => t('titlePage'))

// methods
const localeCollectionPath = (playlistPath?: string) =>
  localePath({ path: getCollectionPath(playlistPath) })
const isCollectionInPlaylist = (
  playlistData: Playlist | undefined,
  name: string | undefined,
) =>
  !!name &&
  !!playlistData?.collections.some((collection) => collection.name === name)
const isTrackInPlaylist = (
  playlistData: Playlist | undefined,
  trackCandidate: string | undefined,
) =>
  !!trackCandidate &&
  !!playlistData?.items.some(
    (playlistItem) => playlistItem.fileName === trackCandidate,
  )
// Collection and track URLs look alike, so the parent listing decides which
// one the last segment names. A name used by both opens the collection.
const resolveRoute = async () => {
  const pathParts = routePathParts.value

  if (!pathParts.length) {
    return { playlistData: await fetchPlaylistData(), playlistPath: undefined }
  }

  const name = pathParts[pathParts.length - 1]
  const parentPath = pathParts.slice(0, -1).join('/') || undefined
  const parentData = await fetchPlaylistData(parentPath)

  if (isCollectionInPlaylist(parentData, name)) {
    const playlistPath = pathParts.join('/')

    return { playlistData: await fetchPlaylistData(playlistPath), playlistPath }
  }

  if (isTrackInPlaylist(parentData, name)) {
    return { playlistData: parentData, playlistPath: parentPath, track: name }
  }

  throw createError({ status: 404, statusText: 'Not Found', fatal: true })
}
let initRequestId = 0

const init = async () => {
  const requestId = ++initRequestId

  if (route.path.length > 1 && route.path.endsWith('/')) {
    // Former collection URLs had a trailing slash.
    await nuxtApp.runWithContext(() =>
      navigateTo(
        { path: withoutTrailingSlash(route.path), query: route.query },
        { redirectCode: 301, replace: true },
      ),
    )
    return
  }

  isLoading.value = true

  const {
    playlistData: playlistDataFetch,
    playlistPath,
    track,
  } = await resolveRoute().catch((error) => {
    // Without this, a missing collection renders "no items" with status 200.
    if (error?.status === 404) {
      throw createError({ status: 404, statusText: 'Not Found', fatal: true })
    }

    throw error
  })

  if (requestId !== initRequestId) return

  resolvedPlaylistPath.value = playlistPath
  playlistData.value = playlistDataFetch

  // Try to select and play track as indicated by route path.
  if (store.playerData.isPaused && track) {
    const playlistItem = playlistDataFetch.items.find(
      (item) => item.fileName === track,
    )

    if (playlistItem) play(playlistItem, playlistPath, true, playlistDataFetch)
  }

  isLoading.value = false
}
const titleHead = computed(() =>
  store.playerData.currentTrack?.fileName && !store.playerData.isPaused
    ? store.playerData.currentTrack.fileName
    : title.value,
)
const getPlaylistPath = (name: string) =>
  joinPathSegments(resolvedPlaylistPath.value, name)
const getPlaylistLink = (name: string) =>
  localeCollectionPath(getPlaylistPath(name))

// computations
const routePathParts = computed(() => {
  // A trailing slash surfaces as an empty last segment until init()
  // redirects it away.
  if (Array.isArray(route.params.path)) {
    return route.params.path.filter(Boolean)
  }

  if (typeof route.params.path === 'string') return [route.params.path]

  return []
})
// VioLayoutBreadcrumbs always links its own slot content to the current
// route.path (it's the "you are here" label, not a root link) — so "Mixes"
// and every ancestor level must go through `prefixes` instead, leaving only
// the deepest segment (the actual current page) in the slot.
const breadcrumbPrefixes = computed(() => {
  // At root, the slot itself already renders "Mixes" as the (self-linked)
  // current page — don't also list it as a prefix, or it shows up twice.
  if (!resolvedPlaylistPath.value) return

  const prefixes = [{ name: title.value, to: localeCollectionPath() }]
  const playlistPathParts = resolvedPlaylistPath.value.split('/')
  // The deepest playlist segment is the current page (rendered via the slot
  // below), regardless of whether a track within it is also deep-linked —
  // a track is content inside the playlist, not a breadcrumb level of its own.
  const clickableCount = playlistPathParts.length - 1

  for (let index = 0; index < clickableCount; index++) {
    const playlistPath = playlistPathParts.slice(0, index + 1).join('/')

    prefixes.push({
      name: playlistPathParts[index]!,
      to: localeCollectionPath(playlistPath),
    })
  }

  return prefixes
})
const currentLabel = computed(() => {
  if (resolvedPlaylistPath.value) {
    const playlistPathParts = resolvedPlaylistPath.value.split('/')

    return playlistPathParts[playlistPathParts.length - 1]
  }

  return title.value
})

// lifecycle
watch(
  () => route.path,
  async () => {
    const pathParts = routePathParts.value
    const name = pathParts[pathParts.length - 1]
    const parentPath = pathParts.slice(0, -1).join('/') || undefined

    // Skip the refetch when the shown playlist stays the same, e.g. when
    // playing a track only swaps the last segment of the URL.
    if ((pathParts.join('/') || undefined) === resolvedPlaylistPath.value)
      return
    if (
      parentPath === resolvedPlaylistPath.value &&
      isTrackInPlaylist(playlistData.value, name) &&
      !isCollectionInPlaylist(playlistData.value, name)
    ) {
      return
    }

    await init()
  },
)

// initialization
await init()
useCrealHeadDefault({
  description: t('description'),
  title: titleHead,
})
</script>

<i18n lang="yaml">
de:
  description: Mixe von DJ cReal anhören.
  itemsNone: Keine Elemente gefunden.
  titlePage: Mixe
en:
  description: Listen to mixes by DJ cReal.
  itemsNone: No items found.
  titlePage: Mixes
</i18n>
