<template lang="pug">
  CarSearchFilters(
    v-if="showFilters"
    :filters="filters"
    :loading="loading"
    @search="onSearch"
  )

  v-progress-linear.mt-8(
    v-if="loading"
    indeterminate
    class="mb-4"
  )

  CarSearchResult(
    :cars="cars"
  )

  .d-flex.justify-center.mt-2
    CarSearchPagination(
      v-if="pages > 1"
      v-model="page"
      :length="pages"
    )
</template>

<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Car } from '@/types/Car'
import { api } from '@/api'

import CarSearchFilters from '@/components/CarSearchFilters.vue'
import CarSearchResult from '@/components/CarSearchResult.vue'
import CarSearchPagination from '@/components/CarSearchPagination.vue'

const cars = ref<Car[]>([])
const loading = ref(false)
const page = ref(1)
const limit = ref(9)
const total = ref(0)
const showFilters = ref(false)

const filters = reactive({
  search: '',
  brand: '',
  hasImage: false,
  priceFrom: null as number | null,
  priceTo: null as number | null,
})

const route = useRoute()
const router = useRouter()

const pages = computed(() => {
  return Math.ceil(total.value / limit.value)
})

function syncFiltersFromUrl() {
  filters.search = String(route.query.search || '')
  filters.brand = String(route.query.brand || '')
  filters.hasImage = route.query.hasImage === 'true'

  filters.priceFrom = route.query.priceFrom
    ? Number(route.query.priceFrom)
    : null

  filters.priceTo = route.query.priceTo
    ? Number(route.query.priceTo)
    : null

  page.value = route.query.page
    ? Number(route.query.page)
    : 1
}

function updateUrl() {
  router.replace({
    query: {
      search: filters.search || undefined,
      brand: filters.brand || undefined,
      hasImage: filters.hasImage ? 'true' : undefined,
      priceFrom: filters.priceFrom || undefined,
      priceTo: filters.priceTo || undefined,
      page: String(page.value),
    },
  })
}

async function onSearch(payload: {
  search: string
  brand: string
  hasImage: boolean
  priceFrom: number | null
  priceTo: number | null
}) {
  filters.search = payload.search
  filters.brand = payload.brand
  filters.hasImage = payload.hasImage
  filters.priceFrom = payload.priceFrom
  filters.priceTo = payload.priceTo

  page.value = 1

  updateUrl()
  await fetchCars()
}

async function fetchCars() {
  loading.value = true

  try {
    const params: Record<string, string | number | boolean> = {
      _page: page.value,
      _per_page: limit.value,
    }

    if (filters.search) {
      params['name:contains'] = filters.search
    }

    if (filters.brand) {
      params.brand = filters.brand
    }

    if (filters.hasImage) {
      params.hasImage = true
    }

    if (filters.priceFrom) {
      params.price_gte = filters.priceFrom
    }

    if (filters.priceTo) {
      params.price_lte = filters.priceTo
    }

    const response = await api.get('/cars', {
      params,
    })

    cars.value = response.data.data
    total.value = response.data.items
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

watch(
  page,
  async () => {
    updateUrl()
    await fetchCars()
  },
)

onMounted(async () => {
  syncFiltersFromUrl()
  showFilters.value = true
  await fetchCars()
})
</script>
