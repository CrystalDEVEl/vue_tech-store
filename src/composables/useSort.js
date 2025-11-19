import { reactive } from "vue";
import { cards } from "../api/Cards";

export const useSortFilters = () => {
  const sortFilters = reactive({
    selectedOption: "",
  });

  function sortProducts() {
    const productsToSort = [...cards];
    if (!sortFilters.selectedOption) {
      return productsToSort;
    }
    if (sortFilters.selectedOption == "По рейтингу") {
      console.log(sortFilters.selectedOption);
      return productsToSort.sort((a, b) => b.rate - a.rate);
    }
    if (sortFilters.selectedOption == "По цене (сначала дешевые)") {
      console.log(sortFilters.selectedOption);
      return productsToSort.sort((a, b) => a.price - b.price);
    }
    if (sortFilters.selectedOption == "По цене (сначала дорогие)") {
      console.log(sortFilters.selectedOption);
      return productsToSort.sort((a, b) => b.price - a.price);
    }
    return productsToSort;
  }

  return {
    sortFilters,
    sortProducts,
  };
};
