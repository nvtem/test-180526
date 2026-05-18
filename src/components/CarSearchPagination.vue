<template lang="pug">
  .d-flex.justify-center.mt-6
    v-pagination(
      v-model="model"
      :length="length"
      :total-visible="5"
      rounded="circle"
    )
</template>

<script setup lang="ts">
defineProps<{
  length: number
}>()

const model = defineModel<number>({
  required: true,
})
</script>
