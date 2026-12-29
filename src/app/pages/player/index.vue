<script setup lang="ts">
const localePath = useLocalePath()
const { playlist, track } = useRoute().query

// Links from before mixes had an address of their own.
await navigateTo(
  localePath({
    path:
      typeof playlist === 'string' && typeof track === 'string'
        ? getTrackPath(playlist, track)
        : MIXES_PATH,
  }),
  { redirectCode: 301 },
)
</script>
