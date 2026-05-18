<template lang="pug">
  v-form(@submit.prevent="submit")
    v-text-field(
      label="Название"
      v-model="localFilters.search"
    )

    v-row.align-center
      v-col(cols="12" md="4")
        .d-flex.align-center.ga-2
          v-select.flex-grow-1(
            label="Производитель"
            :items="brandItems"
            v-model="localFilters.brand"
          )

          v-btn(
            v-if="localFilters.brand"
            color="grey"
            variant="text"
            icon="mdi-close"
            @click="localFilters.brand = ''"
            style="margin-top: -14px;"
          )

      v-col(cols="6" md="4")
        v-text-field(
          label="Цена от"
          type="number"
          :min="0"
          :max="1000000"
          v-model="localFilters.priceFrom"
        )

      v-col(cols="6" md="4")
        v-text-field(
          label="Цена до"
          type="number"
          :min="0"
          :max="1000000"
          v-model="localFilters.priceTo"
        )

    v-checkbox(
      label="Только с фото"
      v-model="localFilters.hasImage"
    )

    v-btn(
      @click="submit"
      type="submit"
      color="blue"
      size="large"
    ) Найти
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const brandItems = [
  'BMW',
  'Audi',
  'Mercedes',
  'Toyota',
  'Honda',
  'Ford',
  'Volkswagen',
  'Tesla',
  'Nissan',
  'Hyundai',
]

const props = defineProps<{
  filters: {
    search: string
    brand: string
    hasImage: boolean
    priceFrom: number | null
    priceTo: number | null
  }
}>()

const emit = defineEmits<{
  search: [typeof props.filters]
}>()

const localFilters = reactive({
  ...props.filters,
})

function submit() {
  emit('search', localFilters)
}
</script>
