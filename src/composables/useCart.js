import { ref, computed, onMounted } from "vue";
import * as api from "@/services/cartApi";

const cart = ref([]);

export function useCart() {
  const loadCart = async () => {
    cart.value = await api.getCart();
  };

  const add = async (product) => {
    const item = {
      productId: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      description: product.description || "",
      float: product.float || "BS",
      rarity: product.rarity || "consumer",
      quantity: 1,
    };

    const newItem = await api.addToCart(item);
    cart.value.push(newItem);
  };

  const remove = async (id) => {
    await api.removeFromCart(id);
    cart.value = cart.value.filter((i) => i.id !== id);
  };

  const clearCart = async () => {
    for (const item of cart.value) {
      await api.removeFromCart(item.id);
    }

    cart.value = [];
  };

  const count = computed(() => cart.value.length);

  onMounted(loadCart);

  return {
    cart,
    loadCart,
    add,
    remove,
    clearCart,
    count,
  };
}
