<template>
  <div class="cart">
    <h1 class="cart__title">Корзина</h1>

    <div v-if="!cart.length" class="cart__empty">Пусто</div>

    <div v-else>
      <div class="cart__list">
        <div class="cart__item" v-for="item in cart" :key="item.id">
          <div class="cart__left">
            <div class="cart__img-wrapper">
              <img :src="item.image" class="cart__img" />

              <div class="cart__badge">
                {{ item.float }}
              </div>

              <div v-if="item.rarity" :class="['cart__rarity', item.rarity]">
                {{ item.rarity }}
              </div>
            </div>

            <div>
              <p class="cart__name">{{ item.title }}</p>
              <p class="cart__desc">{{ item.description }}</p>
            </div>
          </div>

          <div class="cart__right">
            <span class="cart__price">
              {{ Number(item.price) * (item.quantity || 1) }}$
            </span>

            <button class="cart__remove" @click="remove(item.id)">✕</button>
          </div>
        </div>
      </div>

      <div class="cart__summary">
        <div class="cart__summary-info">
          <p>Товаров: {{ totalCount }}</p>

          <p class="cart__total">
            Итого: <span>{{ total }}$</span>
          </p>
        </div>

        <button class="cart__checkout" @click="handleCheckout">
          Оформить заказ
        </button>
      </div>
    </div>

    <transition name="alert">
      <div v-if="showAlert" class="checkout-alert">
        Товары добавлены в Инвентарь
      </div>
    </transition>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { addToInventory } from "@/composables/useItems";
import { useCart } from "@/composables/useCart";

const { cart, remove, clearCart } = useCart();

const showAlert = ref(false);

const totalCount = computed(() =>
  cart.value.reduce((sum, item) => sum + (item.quantity || 1), 0),
);

const total = computed(() =>
  cart.value.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity || 1),
    0,
  ),
);

const handleCheckout = async () => {
  if (!cart.value.length) return;

  cart.value.forEach((item) => {
    addToInventory(item);
  });

  await clearCart();

  showAlert.value = true;

  setTimeout(() => {
    showAlert.value = false;
  }, 2500);
};
</script>

<style scoped lang="scss">
.cart {
  min-height: 64vh;
  background: #111111;
  padding: 40px;
  color: white;
}

.cart__title {
  font-size: 32px;
  margin-bottom: 20px;
  color: #d0cac1;
}

.cart__list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
}

.cart__item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 350px;
  height: 120px;
  background: linear-gradient(145deg, #111, #1a1a1a);
  border: 2px solid #ff9900;
  border-radius: 16px;
  padding: 16px 20px;
  transition: 0.3s;
}

.cart__item:hover {
  transform: translateY(-4px) scale(1.01);
  box-shadow: 0 10px 30px rgba(255, 153, 0, 0.25);
}

.cart__left {
  display: flex;
  align-items: center;
  gap: 15px;
}

.cart__img-wrapper {
  position: relative;
}

.cart__img {
  width: 100px;
  height: 90px;
  border-radius: 12px;
  background: linear-gradient(45deg, #ffcb7c, #ff9900);
  object-fit: contain;
  padding: 5px;
}

.cart__badge {
  position: absolute;
  top: -8px;
  left: -8px;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  background: #ff9900;
  color: #fff;
}

.cart__rarity {
  position: absolute;
  top: -8px;
  right: -8px;
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  color: #fff;
}

.cart__rarity.consumer {
  background: #9ca3af;
}

.cart__rarity.industrial {
  background: #6ee7ff;
}

.cart__rarity.mil-spec {
  background: #3b82f6;
}

.cart__rarity.restricted {
  background: #8b5cf6;
}

.cart__rarity.classified {
  background: #ff4dd2;
}

.cart__rarity.covert {
  background: #ef4444;
}

.cart__rarity.knife {
  background: #f59e0b;
  color: #000;
}

.cart__name {
  font-weight: 700;
  max-width: 140px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cart__desc {
  font-size: 13px;
  opacity: 0.6;
}

.cart__right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cart__price {
  font-size: 18px;
  font-weight: 700;
}

.cart__remove {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  background: #ef4444;
  color: white;
  cursor: pointer;
}

.cart__summary {
  width: 100%;
  max-width: 1100px;
  margin: 40px auto 0;
  padding: 20px;
  border: 2px solid #ff9900;
  border-radius: 16px;
  background: #111;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cart__total {
  font-size: 22px;
  font-weight: 700;
  color: #ff9900;
}

.cart__checkout {
  padding: 12px 24px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #ff9900, #ff7700);
  color: black;
  font-weight: 700;
  cursor: pointer;
}

.cart__empty {
  opacity: 0.6;
}

.checkout-alert {
  position: fixed;
  top: 100px;
  right: 100px;
  background: #ff9900;
  color: #111;
  font-weight: 700;
  padding: 14px 20px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(255, 153, 0, 0.4);
  z-index: 9;
}

.alert-enter-active,
.alert-leave-active {
  transition: all 0.3s ease;
}

.alert-enter-from,
.alert-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
