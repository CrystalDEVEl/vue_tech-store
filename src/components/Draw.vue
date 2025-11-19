<script setup>
import { formatCurrency } from "../utils/formatCurency";
import DrawItem from "./Drawitem.vue";
const props = defineProps({
  totalAmount: {
    type: Number,
    required: true,
  },
});

const cart = defineModel("cart");
const isClose = defineModel("cartIsOpen");
function closeCart() {
  isClose.value = false;
  document.documentElement.classList.remove("overflow-y-hidden");
}
</script>

<template>
  <div>
    <div
      class="fixed left-0 top-0 h-full w-full bg-black z-10 opacity-70"
    ></div>

    <div
      class="z-20 bg-white w-96 h-full flex flex-col justify-between fixed right-0 top-0 p-8"
    >
      <div>
        <div class="h[50px] w-full flex justify-between mb-5">
          <h1 class="text-2xl font-bold text-gray-800">Your Cart</h1>
          <button
            @click="closeCart"
            class="w-10 h-10 p-1 cursor-pointer border-2 border-gray-400 rounded-xl"
          >
            <img src="/src/img/Krestiksvgpng.ru_.svg" alt="" />
          </button>
        </div>
        <div class="flex flex-col gap-2 max-h-[700px] overflow-y-auto p-3">
          <DrawItem
            v-for="item in cart"
            :key="item.id"
            :item="item"
            v-model:cart="cart"
          />
        </div>
      </div>
      <div class="flex flex-col items-center justify-center">
        <button class="p-4 w-full bg-green-500 rounded-4xl">
          Оформить заказ
        </button>
        <p>Сумма Заказа: {{ formatCurrency(totalAmount) }}</p>
      </div>
    </div>
  </div>
</template>
