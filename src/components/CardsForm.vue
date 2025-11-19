<script setup>
import { ref } from "vue";
import Card from "./Card.vue";

const cart = defineModel("cart");
const props = defineProps({
  filtreditems: {
    type: Object,
    required: true,
  },
});
const selectedSort = defineModel("selectedSort");
</script>

<template>
  <main class="flex-1">
    <!-- Sorting and Results -->
    <div class="bg-white rounded-lg shadow-sm p-4 mb-6">
      <div
        class="flex flex-col md:flex-row justify-between items-start md:items-center"
      >
        <div class="mb-4 md:mb-0">
          <p class="text-gray-600">
            Найдено <span class="font-semibold">24</span> товара
          </p>
        </div>
        <div class="flex items-center space-x-4">
          <div class="flex items-center space-x-2">
            <span class="text-gray-600">Сортировка:</span>
            <select
              v-model="selectedSort"
              class="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option>По популярности</option>
              <option>По цене (сначала дешевые)</option>
              <option>По цене (сначала дорогие)</option>
              <option>По рейтингу</option>
            </select>
          </div>
          <div class="flex items-center space-x-2">
            <button
              class="p-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100"
            >
              <i class="fas fa-th"></i>
            </button>
            <button
              class="p-2 border border-blue-500 rounded-lg text-blue-600 bg-blue-50"
            >
              <i class="fas fa-list"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
    <div
      v-if="filtreditems == ''"
      class="w-full h-[900px] text-8xl font-bold flex justify-center items-center"
    >
      <p class="text-gray-500 opacity-60">Ничего не найдено :(</p>
    </div>
    <!-- Products Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card
        v-for="card in filtreditems"
        :key="card.id"
        :card="card"
        v-model:cart="cart"
      />
    </div>

    <!-- Pagination -->
    <div class="flex justify-center mt-8">
      <nav class="flex items-center space-x-2">
        <button
          class="px-3 py-2 rounded-lg border border-gray-300 text-gray-500 hover:bg-gray-50"
        >
          <i class="fas fa-chevron-left"></i>
        </button>
        <button
          class="px-3 py-2 rounded-lg border border-blue-500 bg-blue-50 text-blue-600 font-semibold"
        >
          1
        </button>
        <button
          class="px-3 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
        >
          2
        </button>
        <button
          class="px-3 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
        >
          3
        </button>
        <button
          class="px-3 py-2 rounded-lg border border-gray-300 text-gray-500"
        >
          ...
        </button>
        <button
          class="px-3 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50"
        >
          8
        </button>
        <button
          class="px-3 py-2 rounded-lg border border-gray-300 text-gray-500 hover:bg-gray-50"
        >
          <i class="fas fa-chevron-right"></i>
        </button>
      </nav>
    </div>
  </main>
</template>
