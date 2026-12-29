export const MIXES_PATH = '/mixes'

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

/** The address of a mix, without the locale. */
export const getTrackPath = (collection: string, fileName: string) =>
  [
    MIXES_PATH,
    ...collection.split('/').map(encodeSegment),
    encodeSegment(fileName),
  ].join('/')
