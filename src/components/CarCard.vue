<template lang="pug">
  v-card.h-100
    v-img(
      v-if="car.hasImage"
      :src="car.image"
      height="220"
      cover
    )

    .d-flex.align-center.justify-center.bg-grey-lighten-3(
      v-else
      style="height: 220px"
    )
      span.text-grey Нет фото

    v-card-title {{ car.name }}
    v-card-subtitle {{ car.brand }}

    v-card-text
      .text-h6.font-weight-bold
        | ${{ car.price }}
</template>

<script setup lang="ts">
import type { Car } from '@/types/Car'

defineProps<{
  car: Car
}>()
</script>
