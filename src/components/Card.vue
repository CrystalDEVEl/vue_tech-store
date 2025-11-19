<script setup>
import { formatCurrency } from "../utils/formatCurency";

const props = defineProps({
  card: {
    type: Object,
    required: true,
  },
});

const cart = defineModel("cart");

function incrementToCart(card) {
  const existingItem = cart.value.find((item) => item.id === card.id);
  if (!existingItem) {
    cart.value.push(card);
  }
  props.card.qty += 1;
}

function decrementFromCart(card) {
  const existingItemId = cart.value.findIndex((item) => item.id === card.id);

  if (existingItemId !== -1) {
    const existingItem = cart.value[existingItemId];
    existingItem.qty -= 1;

    if (existingItem.qty <= 0) {
      cart.value.splice(existingItemId, 1);
    }
  }
}
</script>

<template>
  <div class="bg-white rounded-lg overflow-hidden">
    <div>
      <img :src="props.card.img" class="w-[300px] h-[300px] object-cover" />
      <button
        class="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md text-gray-500 hover:text-red-500"
      >
        <i class="far fa-heart"></i>
      </button>
    </div>
    <div class="p-4">
      <h3 class="font-semibold text-lg mb-1">{{ props.card.title }}</h3>
      <div class="flex items-center mb-2">
        <span class="text-gray-500 text-sm ml-1"
          >{{ props.card.rate }} (128)</span
        >
      </div>
      <div class="flex items-center justify-between mb-3">
        <div>
          <span class="text-2xl font-bold text-gray-800">{{
            formatCurrency(props.card.price)
          }}</span>
        </div>
      </div>
      <div class="flex space-x-2 ml-[50%]">
        <button
          v-if="card.qty < 1"
          @click="incrementToCart(props.card)"
          class="test-btn flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          В корзину
        </button>

        <div v-else>
          <button
            @click="decrementFromCart(props.card)"
            class="w-[50px] flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            -
          </button>

          <a> {{ props.card.qty }} </a>

          <button
            @click="incrementToCart(props.card)"
            class="w-[50px] flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            +
          </button>
        </div>

        <button
          class="bg-gray-200 text-gray-700 p-2 rounded-lg hover:bg-gray-300 transition"
        >
          <i class="fas fa-ellipsis-v"></i>
        </button>
      </div>
    </div>
  </div>
</template>
