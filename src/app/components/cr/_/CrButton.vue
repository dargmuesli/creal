<template>
  <component
    :is="to ? NuxtLink : 'button'"
    class="inline-flex items-center justify-center gap-3 border-2 text-center font-semibold whitespace-nowrap transition-colors"
    :class="[SIZES[size], VARIANTS[variant]]"
    v-bind="to ? { to } : { type }"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
import { NuxtLink } from '#components'

// `outline` and `solid` are for dark surfaces, `ink` and `ink-outline` for light ones. `creal` marks playing and booking.
const VARIANTS = {
  creal:
    'border-creal bg-creal text-ink hover:border-creal-bright hover:bg-creal-bright',
  ink: 'border-ink bg-ink text-paper hover:border-[#2b2b2a] hover:bg-[#2b2b2a]',
  'ink-outline': 'border-ink text-ink hover:bg-ink hover:text-paper',
  outline: 'border-paper text-paper hover:bg-paper hover:text-ink',
  solid: 'border-paper bg-paper text-ink hover:bg-ink hover:text-paper',
}
const SIZES = {
  large: 'h-16 px-10',
  medium: 'h-14 px-6',
  small: 'h-11 px-4 text-base',
}

const {
  size = 'medium',
  to = undefined,
  type = 'button',
  variant = 'outline',
} = defineProps<{
  size?: 'large' | 'medium' | 'small'
  to?: string
  type?: 'button' | 'submit'
  variant?: 'creal' | 'ink' | 'ink-outline' | 'outline' | 'solid'
}>()
</script>
