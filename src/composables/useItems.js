import { ref } from "vue";
import axios from "axios";
import { useLoader } from "./useLoader.js";

export const items = ref([]);

const { isLoading: itemsLoading, showLoader, hideLoader } = useLoader();

export const fetchItems = async () => {
  showLoader();

  try {
    const res = await axios.get(
      "https://69a6ffd82cd1d055268f8eb0.mockapi.io/api/products",
    );

    items.value = res.data || [];
  } catch (err) {
    console.error(err);
    items.value = [];
  } finally {
    hideLoader();
  }
};

export const createItem = async (newProduct) => {
  showLoader();

  try {
    const res = await axios.post(
      "https://69a6ffd82cd1d055268f8eb0.mockapi.io/api/products",
      newProduct,
    );

    items.value.unshift(res.data);
    return res.data;
  } catch (err) {
    console.error(err);
    throw err;
  } finally {
    hideLoader();
  }
};

export const updateItem = async (updatedProduct) => {
  showLoader();

  try {
    await axios.put(
      `https://69a6ffd82cd1d055268f8eb0.mockapi.io/api/products/${updatedProduct.id}`,
      updatedProduct,
    );

    const index = items.value.findIndex(
      (item) => String(item.id) === String(updatedProduct.id),
    );

    if (index !== -1) {
      items.value[index] = { ...updatedProduct };
    }
  } catch (err) {
    console.error(err);
    throw err;
  } finally {
    hideLoader();
  }
};

export const deleteItem = async (id) => {
  showLoader();

  try {
    await axios.delete(
      `https://69a6ffd82cd1d055268f8eb0.mockapi.io/api/products/${id}`,
    );

    items.value = items.value.filter((item) => String(item.id) !== String(id));
  } catch (err) {
    console.error(err);
    throw err;
  } finally {
    hideLoader();
  }
};

export { itemsLoading as loading, showLoader, hideLoader };

export const inventory = ref(
  JSON.parse(localStorage.getItem("inventory")) || [],
);

const saveInventory = () => {
  localStorage.setItem("inventory", JSON.stringify(inventory.value));
};

export const addToInventory = (item) => {
  inventory.value.push({
    id: Date.now() + Math.random(),

    title: item.title || "",
    price: Number(item.price) || 0,
    image: item.image || "",
    description: item.description || "",

    float: item.float || "FN",

    rarity: String(item.rarity || "").trim(),
  });

  saveInventory();
};

export const removeFromInventory = (id) => {
  inventory.value = inventory.value.filter(
    (item) => String(item.id) !== String(id),
  );

  saveInventory();
};

export const clearInventory = () => {
  inventory.value = [];
  saveInventory();
};
