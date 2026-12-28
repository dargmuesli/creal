export const MIXES_PATH = '/mixes'

export const decodeUriComponentSafe = (value: string) => {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export const joinPathSegments = (...parts: (string | undefined)[]) =>
  parts.filter(Boolean).join('/')

const pathToSegments = (playlistPath?: string) =>
  playlistPath ? playlistPath.split('/').filter(Boolean) : []

// Matches how vue-router spells route.path, which the canonical link is built
// from. encodeURIComponent would also escape characters like "," and "'",
// making links and sitemap entries differ from the canonical URL.
const encodeSegment = (segment: string) =>
  encodeURI(segment)
    .replaceAll('%5B', '[')
    .replaceAll('%5D', ']')
    .replaceAll('%7C', '|')
    .replaceAll('#', '%23')
    .replaceAll('?', '%3F')
    .replaceAll('/', '%2F')

const buildMixPath = (segments: string[]) =>
  segments.length
    ? `${MIXES_PATH}/${segments.map(encodeSegment).join('/')}`
    : MIXES_PATH

export const getCollectionPath = (playlistPath?: string) =>
  buildMixPath(pathToSegments(playlistPath))

export const getTrackPath = (playlistPath: string | undefined, track: string) =>
  buildMixPath([...pathToSegments(playlistPath), track])

// Inverse of getTrackPath: splits a stored track path (which always starts
// with MIXES_PATH) into the playlist prefix and the decoded track file name.
export const parseTrackPath = (trackPath: string) => {
  const segments = trackPath.split('/').filter(Boolean)
  const rest = segments.slice(1)
  const fileName = decodeUriComponentSafe(rest[rest.length - 1] ?? '')
  const playlistPath =
    rest.slice(0, -1).map(decodeUriComponentSafe).join('/') || undefined

  return { playlistPath, fileName }
}

export const getPlaylistPrefix = (playlistPath?: string) =>
  playlistPath ? `${playlistPath}/` : ''
