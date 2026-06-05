<template>
  <div class="inventory">
    <h1 class="inventory__title">Инвентарь</h1>

    <div v-if="inventory.length" class="inventory__grid">
      <div v-for="item in inventory" :key="item.id" class="inventory__card">
        <div class="inventory__float">
          {{ item.float }}
        </div>

        <div :class="['inventory__rarity', item.rarity || 'consumer']">
          {{ item.rarity || "consumer" }}
        </div>

        <img :src="item.image" alt="" />

        <h3>{{ item.title }}</h3>

        <p>{{ item.description }}</p>

        <span>{{ item.price }}$</span>
      </div>
    </div>

    <p v-else class="empty">Инвентарь пуст</p>
  </div>
</template>

<script setup>
import { inventory } from "@/composables/useItems";
</script>

<style scoped lang="scss">
.inventory {
  min-height: 100vh;
  background: #111;
  color: white;
  padding: 40px;
}

.inventory__title {
  font-size: 34px;
  margin-bottom: 30px;
}

.inventory__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 260px));
  gap: 20px;
  justify-content: start;
}

.inventory__card {
  position: relative;
  background: #1a1a1a;
  border: 2px solid #ff9900;
  border-radius: 18px;
  padding: 16px;
  text-align: center;
  transition: 0.3s;
}

.inventory__card:hover {
  transform: translateY(-6px);
}

.inventory__card img {
  width: 100%;
  height: 130px;
  object-fit: contain;
  background: #ff9900;
  border-radius: 12px;
}

.inventory__card h3 {
  margin: 12px 0 6px;
}

.inventory__card p {
  font-size: 14px;
  opacity: 0.7;
  min-height: 36px;
}

.inventory__card span {
  color: #ff9900;
  font-weight: 700;
  font-size: 18px;
}

.inventory__float {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #ff8000;
  color: #fff;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}

.inventory__rarity {
  position: absolute;
  top: 10px;
  right: 10px;
  color: #fff;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
}

.inventory__rarity.consumer {
  background: #9ca3af;
}

.inventory__rarity.industrial {
  background: #6ee7ff;
}

.inventory__rarity.mil-spec {
  background: #3b82f6;
}

.inventory__rarity.restricted {
  background: #8b5cf6;
}

.inventory__rarity.classified {
  background: #ff4dd2;
}

.inventory__rarity.covert {
  background: #ef4444;
}

.inventory__rarity.knife {
  background: #f59e0b;
  color: #000;
}

.empty {
  opacity: 0.7;
}
</style>
