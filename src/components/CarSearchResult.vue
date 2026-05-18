<template lang="pug">
  .mt-8
    v-row(v-if="cars.length")
      v-col(
        v-for="car in cars"
        :key="car.id"
        cols="12"
        md="6"
        lg="4"
      )
        v-card.h-100
          template(v-if="car.hasImage")
            v-img(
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

    v-alert(v-else) Ничего не найдено
</template>

<script setup lang="ts">
import type { Car } from '@/types/Car'

defineProps<{
  cars: Car[]
}>()
</script>
