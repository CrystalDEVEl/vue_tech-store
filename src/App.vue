<script setup>
import { ref, computed, watch, reactive } from "vue";
import CardsForm from "./components/CardsForm.vue";
import Draw from "./components/Draw.vue";
import Filters from "./components/Filters.vue";
import Footer from "./components/Footer.vue";
import Header from "./components/Header.vue";
import { useFilters } from "./composables/useFilters";
import { useSortFilters } from "./composables/useSort";

const cart = ref([]);
const cartIsOpen = ref(false);

const filtreditems = ref([]);
const brands = ref(["Apple", "Samsung", "Xiaomi", "Huawei", "Sony"]);
const rates = ref([4.5, 4.0, 3.0]);

const { filters, filterProducts } = useFilters();

const { sortFilters, sortProducts } = useSortFilters();

watch(
  filters,
  () => {
    filtreditems.value = filterProducts();
  },
  { immediate: true }
);

watch(
  sortFilters,
  () => {
    filtreditems.value = sortProducts();
  },
  { immediate: true }
);

const cartLength = computed(() => {
  return cart.value.reduce((totalLenght, item) => {
    return (totalLenght += item.qty || 0);
  }, 0);
});

const totalAmount = computed(() => {
  return cart.value.reduce((totalSum, item) => {
    return (totalSum += item.price * item.qty);
  }, 0);
});
</script>

<template>
  <Draw
    v-if="cartIsOpen"
    v-model:cartIsOpen="cartIsOpen"
    v-model:cart="cart"
    :totalAmount="totalAmount"
  />
  <Header
    v-model:cartIsOpen="cartIsOpen"
    v-model:searchQuery="filters.searchQuery"
    :cartLength="cartLength"
  />
  <div class="container mx-auto px-4 py-8">
    <div class="flex flex-col md:flex-row gap-8">
      <Filters
        :brands="brands"
        :rates="rates"
        :selectedBrands="filters.selectedBrands"
        v-model:maxPrice="filters.maxPrice"
        v-model:minPrice="filters.minPrice"
        v-model:selectedBrands="filters.selectedBrands"
        v-model:selectedRates="filters.selectedRates"
      />
      <CardsForm
        v-model:cart="cart"
        v-model:selectedSort="sortFilters.selectedOption"
        :filtreditems="filtreditems"
      />
    </div>
  </div>
  <Footer />
</template>
