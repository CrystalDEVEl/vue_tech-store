<script setup>
const props = defineProps({
  cartLength: {
    type: Number,
    required: true,
  },
});

const isOpen = defineModel("cartIsOpen");
const inputQuery = defineModel("searchQuery");
function openCart() {
  isOpen.value = true;
  document.documentElement.classList.add("overflow-y-hidden");
}
</script>

<template>
  <header class="bg-white shadow-sm">
    <div class="container mx-auto px-4 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <i class="fas fa-store text-2xl text-blue-600"></i>
          <h1 class="text-2xl font-bold text-gray-800">TechStore</h1>
        </div>

        <div class="flex-1 max-w-2xl mx-4">
          <div class="relative">
            <input
              v-model="inputQuery"
              id="searchForm"
              type="text"
              placeholder="Поиск товаров..."
              class="w-full px-4 py-2 pl-10 pr-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <i class="fas fa-search absolute left-3 top-3 text-gray-400"></i>
          </div>
        </div>

        <div class="flex items-center space-x-4">
          <button
            @click="openCart()"
            class="relative p-2 text-gray-600 hover:text-blue-600"
          >
            <i class="fas fa-heart text-xl cursor-pointer">Cart</i>
          </button>
          <button class="relative p-2 text-gray-600 hover:text-blue-600">
            <i class="fas fa-shopping-cart text-xl"></i>
            <span
              class="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
              >{{ cartLength }}
            </span>
          </button>
          <button
            class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Войти
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
