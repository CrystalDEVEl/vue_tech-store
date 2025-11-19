<script setup>
const props = defineProps({
  brands: {
    type: Array,
    required: true,
  },
  selectedBrands: {
    type: Array,
    required: true,
  },
  rates: {
    type: Array,
    required: true,
  },
});

const minPrice = defineModel("minPrice");
const maxPrice = defineModel("maxPrice");
const selectedBrands = defineModel("selectedBrands");
const selectedRates = defineModel("selectedRates");
</script>

<template>
  <aside class="w-full md:w-64 bg-white rounded-lg shadow-sm p-6 h-fit">
    <h2 class="text-xl font-bold text-gray-800 mb-6">Фильтры</h2>

    <!-- Price Filter -->
    <div class="mb-6">
      <h3 class="font-semibold text-gray-700 mb-3">Цена, руб.</h3>
      <div class="flex items-center space-x-2 mb-2">
        <input
          v-model="minPrice"
          type="number"
          placeholder="0"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <span class="text-gray-500">-</span>
        <input
          v-model="maxPrice"
          type="number"
          placeholder="50000"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
    </div>

    <!-- Brands -->
    <div class="mb-6">
      <h3 class="font-semibold text-gray-700 mb-3">Бренды</h3>
      <div class="space-y-2">
        <label
          class="flex items-center"
          v-for="brand in props.brands"
          :key="brand"
        >
          <input
            :value="brand"
            v-model="selectedBrands"
            type="checkbox"
            class="rounded text-blue-600 focus:ring-blue-500"
          />
          <span class="ml-2 text-gray-600">{{ brand }}</span>
        </label>
      </div>
    </div>

    <!-- Rating -->
    <div class="mb-6">
      <h3 class="font-semibold text-gray-700 mb-3">Рейтинг</h3>
      <div class="space-y-2">
        <label
          class="flex items-center"
          v-for="rate in props.rates"
          :key="rate"
        >
          <input
            :value="rate"
            v-model="selectedRates"
            type="checkbox"
            class="rounded text-blue-600 focus:ring-blue-500"
          />
          <span class="ml-2 text-yellow-400">
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="fas fa-star"></i>
            <i class="far fa-star"></i>
            <i class="far fa-star"></i>
            {{ rate }} и выше
          </span>
        </label>
      </div>
    </div>
  </aside>
</template>
