import { withTrailingSlash } from 'ufo'

// localePath() strips the trailing slash (i18n `trailingSlash: false`), which
// turns a collection URL into a track URL and makes the mixes page redirect
// to itself forever, so the slash is restored afterwards.
export const useLocaleCollectionPath = () => {
  const localePath = useLocalePath()

  return (playlistPath?: string) =>
    withTrailingSlash(localePath({ path: getCollectionPath(playlistPath) }))
}
