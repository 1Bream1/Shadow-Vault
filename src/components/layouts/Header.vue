<script setup>
import { defineEmits, ref } from "vue";
import { useCart } from "@/composables/useCart";

const { count } = useCart();

const emit = defineEmits(["open-modal"]);

const mobileMenu = ref(false);

const openModal = () => {
  emit("open-modal");
  mobileMenu.value = false;
};

const toggleMenu = () => {
  mobileMenu.value = !mobileMenu.value;
};

const closeMenu = () => {
  mobileMenu.value = false;
};
</script>

<template>
  <div class="headerBackground">
    <div class="header">
      <div class="header-left">
        <img src="../../assets/icons/logo.svg" alt="logo" />
        <p class="Name">Shadow Vault</p>

        <div class="desktop-nav">
          <router-link class="market" to="/">Market</router-link>
          <router-link to="/trade">Trade</router-link>
          <router-link to="/inventory">Inventory</router-link>
          <router-link to="/faq">FAQ</router-link>
        </div>
      </div>

      <div class="header__right">
        <button class="add-product-btn" @click="openModal">
          + Добавить продукт
        </button>

        <router-link to="/cart" class="cart-btn">
          🛒
          <span v-if="count" class="cart-count">
            {{ count }}
          </span>
        </router-link>

        <button class="burger" @click="toggleMenu">☰</button>
      </div>
    </div>

    <div class="mobile-menu" :class="{ active: mobileMenu }">
      <router-link to="/" @click="closeMenu">Market</router-link>
      <router-link to="/trade" @click="closeMenu">Trade</router-link>
      <router-link to="/inventory" @click="closeMenu">Inventory</router-link>
      <router-link to="/faq" @click="closeMenu">FAQ</router-link>

      <button class="mobile-add-btn" @click="openModal">
        + Добавить продукт
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.headerBackground {
  position: sticky;
  top: 0;
  z-index: 6;
  padding: 18px 0;
  background:
    linear-gradient(180deg, rgba(0, 0, 0, 0.92), rgba(10, 10, 10, 0.95)),
    radial-gradient(
      circle at top left,
      rgba(255, 153, 0, 0.08),
      transparent 35%
    );
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 153, 0, 0.08);
}

.header {
  width: 96%;
  margin: auto;
  padding: 14px 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  background: rgba(15, 15, 15, 0.9);
  border: 1px solid #1f1f1f;
  border-radius: 22px;
  box-shadow:
    0 0 0 1px rgba(255, 153, 0, 0.03),
    0 12px 30px rgba(0, 0, 0, 0.35);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 22px;
}

.header-left img {
  width: 64px;
  filter: drop-shadow(0 0 10px rgba(255, 153, 0, 0.15));
  transition: 0.3s;
}

.header-left img:hover {
  transform: rotate(-8deg) scale(1.05);
}

.Name {
  color: #ff9900;
  font-size: 25px;
  font-weight: 800;
  letter-spacing: 1px;
  padding: 10px 18px;
  border-radius: 14px;
  background: linear-gradient(135deg, #141414, #0c0c0c);
  border: 1px solid #232323;
  text-shadow: 0 0 12px rgba(255, 153, 0, 0.2);
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: 10px;
}

.desktop-nav a {
  position: relative;
  color: #d1d5db;
  text-decoration: none;
  font-size: 16px;
  font-weight: 700;
  padding: 11px 16px;
  border-radius: 12px;
  transition: 0.25s ease;
}

.desktop-nav a:hover {
  color: #ff9900;
  background: #111;
  transform: translateY(-2px);
}

.desktop-nav a.router-link-exact-active {
  color: #000;
  background: linear-gradient(135deg, #ff9900, #ff7700);
  box-shadow: 0 8px 18px rgba(255, 153, 0, 0.22);
}

.header__right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.add-product-btn,
.mobile-add-btn {
  padding: 12px 22px;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  font-weight: 600;
  color: #000;
  background: linear-gradient(135deg, #ff9900, #ff6b00);
  box-shadow: 0 10px 22px rgba(255, 153, 0, 0.18);
  transition: 0.25s;
}

.add-product-btn:hover,
.mobile-add-btn:hover {
  transform: translateY(-2px) scale(1.02);
}

.cart-btn,
.burger {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cart-btn {
  position: relative;
  text-decoration: none;
  font-size: 20px;
  color: #ff9900;
  background: #111;
  border: 1px solid #292929;
  transition: 0.25s;
}

.cart-btn:hover {
  background: #181818;
  transform: translateY(-2px);
  box-shadow: 0 8px 18px rgba(255, 153, 0, 0.12);
}

.cart-count {
  position: absolute;
  top: -5px;
  right: -5px;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  color: #000;
  background: #ff9900;
  display: flex;
  align-items: center;
  justify-content: center;
}

.burger {
  display: none;
  border: 1px solid #292929;
  background: #111;
  color: #ff9900;
  font-size: 22px;
  cursor: pointer;
  transition: 0.25s;
}

.burger:hover {
  transform: rotate(90deg);
}

.mobile-menu {
  display: none;
}

@media (max-width: 900px) {
  .desktop-nav,
  .add-product-btn,
  .Name {
    display: none;
  }

  .burger {
    display: flex;
  }

  .header {
    padding: 14px;
  }

  .header-left img {
    width: 52px;
  }

  .mobile-menu {
    width: 96%;
    margin: 12px auto 0;
    display: flex;
    flex-direction: column;
    gap: 10px;

    max-height: 0;
    overflow: hidden;
    transition: 0.35s ease;

    background: #0f0f0f;
    border-radius: 18px;
    border: 1px solid #1f1f1f;
  }

  .mobile-menu.active {
    max-height: 500px;
    padding: 14px;
  }

  .mobile-menu a {
    text-decoration: none;
    color: white;
    background: #151515;
    padding: 14px;
    border-radius: 12px;
    font-weight: 700;
    transition: 0.25s;
  }

  .mobile-menu a:hover,
  .mobile-menu a.router-link-exact-active {
    background: linear-gradient(135deg, #ff9900, #ff7700);
    color: #000;
  }

  .mobile-add-btn {
    width: 100%;
    margin-top: 6px;
  }
}

@media (max-width: 500px) {
  .header {
    width: 94%;
    padding: 12px;
  }

  .cart-btn,
  .burger {
    width: 42px;
    height: 42px;
  }

  .header-left img {
    width: 46px;
  }
}
</style>
