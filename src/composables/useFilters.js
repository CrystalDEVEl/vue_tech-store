import { reactive } from "vue";
import { cards } from "../api/Cards";

export const useFilters = () => {
  const filters = reactive({
    searchQuery: "",
    selectedBrands: [],
    minPrice: 0,
    maxPrice: 130_000,
    selectedRates: [],
    type: [],
  });

  function filterProducts() {
    return cards.filter((card) => {
      const matchesSearch =
        !filters.searchQuery ||
        card.title.toLowerCase().includes(filters.searchQuery.toLowerCase());

      const matchesMinPrice =
        !filters.minPrice || card.price >= filters.minPrice;
      const matchesMaxPrice =
        !filters.maxPrice || card.price <= filters.maxPrice;
      const matchesBrands =
        filters.selectedBrands.length === 0 ||
        filters.selectedBrands.includes(card.brand);
      const matchesRates = card.rate >= filters.selectedRates;

      return (
        matchesSearch &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesBrands &&
        matchesRates
      );
    });
  }

  return {
    filters,
    filterProducts,
  };
};
