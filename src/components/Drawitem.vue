<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});
const cart = defineModel("cart");
function removeFromCart(cartItem) {
  const existingItemInCartID = cart.value.findIndex(
    (item) => item.id === cartItem.id
  );
  const existingItem = cart.value[existingItemInCartID];
  existingItem.qty = 0;
  cart.value.splice(existingItemInCartID, 1);
}
</script>

<template>
  <div class="flex items-center justify-between p-3 rounded-lg">
    <img class="w-[100px] h-[100px]" :src="props.item.img" alt="" />
    <div class="">
      <p class="font-bold text-lg mb-1">{{ props.item.title }}</p>
      <p class="font-semibold text-sm mb-1">{{ props.item.price }}</p>
      <p class="font-semibold text-sm mb-1">Кол-во: {{ props.item.qty }}</p>
    </div>
    <button
      @click="removeFromCart(props.item)"
      class="w-10 h-10 p-1 cursor-pointer border-2 border-gray-400 rounded-xl"
    >
      <img src="/src/img/Krestiksvgpng.ru_.svg" alt="" />
    </button>
  </div>
</template>
