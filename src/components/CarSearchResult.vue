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
        CarCard(:car="car")

    v-alert(v-else) Ничего не найдено
</template>

<script setup lang="ts">
import CarCard from '@/components/CarCard.vue'
import type { Car } from '@/types/Car'

defineProps<{
  cars: Car[]
}>()
</script>
