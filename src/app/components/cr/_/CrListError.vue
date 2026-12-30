<template>
  <div class="border-error border-2 p-6" role="alert">
    <p class="lead">{{ message }}</p>
    <CrButton class="mt-5" @click="emit('retry')">{{ t('retry') }}</CrButton>
  </div>
</template>

<script setup lang="ts">
const { message } = defineProps<{ message: string }>()
const emit = defineEmits<{ retry: [] }>()

const { t } = useI18n({ useScope: 'global' })
</script>
