<template>
  <div class="item-detail-page">
    <Loader v-if="isLoading" />

    <div v-else>
      <div class="breadcrumb">
        <router-link to="/market">Market</router-link>
        <span class="sep">›</span>
        <span>CS2</span>
        <span class="sep">›</span>
        <span class="current">{{
          currentItem?.title || currentItem?.name
        }}</span>
      </div>

      <div v-if="currentItem">
        <div class="hero-section">
          <div class="preview-card">
            <div
              class="preview-card__bg-glow"
              :class="currentItem.rarity"
            ></div>

            <div class="delivery-badge">
              <span class="delivery-dot"></span>
              Мгновенно
            </div>

            <div class="skin-wrapper">
              <div class="skin-shadow"></div>
              <img
                :src="currentItem.image"
                :alt="currentItem.title"
                class="skin-image"
                @error="(e) => (e.target.style.display = 'none')"
              />
            </div>

            <div class="preview-actions">
              <a
                v-if="currentItem.inspectLink"
                :href="currentItem.inspectLink"
                target="_blank"
                rel="noopener noreferrer"
                class="mini-btn"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                Steam
              </a>
            </div>

            <div class="buy-box">
              <div class="price-block">
                <div class="price-main">
                  {{ currentItem.price }}<span>$</span>
                </div>
                <div class="price-steam">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path
                      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"
                    />
                  </svg>
                  Steam: {{ (Number(currentItem.price) * 1.3).toFixed(2) }}$
                </div>
              </div>
              <button class="buy-now" @click="addToCart">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                >
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path
                    d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"
                  />
                </svg>
                Купить сейчас
              </button>
            </div>
          </div>

          <div class="info-panel">
            <div class="item-meta-top">
              <div :class="['rarity-tag', currentItem.rarity]">
                {{ currentItem.rarity }}
              </div>
              <div class="wear-tag">{{ currentItem.float }}</div>
              <div class="type-tag">{{ currentItem.type }}</div>
            </div>

            <h1 class="item-title">{{ currentItem.title }}</h1>
            <p class="item-subtitle">
              {{
                currentItem.description ||
                "Counter-Strike 2 — Коллекционный предмет"
              }}
            </p>

            <div class="stats-card">
              <div class="stats-card__header">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ff9900"
                  stroke-width="2"
                >
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
                Характеристики
              </div>

              <div class="float-section">
                <div class="float-labels">
                  <span :class="{ active: currentItem.float === 'FN' }"
                    >FN</span
                  >
                  <span :class="{ active: currentItem.float === 'MW' }"
                    >MW</span
                  >
                  <span :class="{ active: currentItem.float === 'FT' }"
                    >FT</span
                  >
                  <span :class="{ active: currentItem.float === 'WW' }"
                    >WW</span
                  >
                  <span :class="{ active: currentItem.float === 'BS' }"
                    >BS</span
                  >
                </div>
                <div class="float-bar">
                  <div class="float-bar__fill"></div>
                  <div
                    class="float-pointer"
                    :style="{ left: floatPercent + '%' }"
                  >
                    <div class="float-pointer__dot"></div>
                    <div class="float-pointer__label">
                      {{ currentItem.float }}
                    </div>
                  </div>
                </div>
              </div>

              <div class="stat-grid">
                <div class="stat-item">
                  <span class="stat-label">Float</span>
                  <strong class="stat-val">{{ currentItem.float }}</strong>
                </div>
                <div class="stat-item">
                  <span class="stat-label">Тип</span>
                  <strong class="stat-val">{{ currentItem.type }}</strong>
                </div>
                <div class="stat-item">
                  <span class="stat-label">Редкость</span>
                  <strong
                    :class="['stat-val', 'rarity-text', currentItem.rarity]"
                    >{{ currentItem.rarity }}</strong
                  >
                </div>
                <div class="stat-item">
                  <span class="stat-label">Модель</span>
                  <strong class="stat-val">{{
                    currentItem.model || "—"
                  }}</strong>
                </div>
              </div>
            </div>

            <div class="category-row">
              <span class="category-label">Категория:</span>
              <button class="category-chip">{{ currentItem.type }}</button>
              <button class="category-chip">{{ currentItem.rarity }}</button>
            </div>
          </div>
        </div>

        <div class="offers-types">
          <div class="section-title">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ff9900"
              stroke-width="2"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            Доступные варианты
          </div>

          <div class="types-grid">
            <div
              class="type-card"
              v-for="item in floatVariants"
              :key="item.code"
              :class="{ active: currentItem.float === item.code }"
              @click="selectFloat(item.code)"
            >
              <span>{{ item.label }}</span>
              <strong>{{ item.count }} предложений</strong>
              <small>
                {{ item.count ? `от ${item.minPrice}$` : "Нет предложений" }}
              </small>
            </div>
          </div>
        </div>

        <div class="offers-section">
          <div class="offers-header">
            <div class="section-title">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ff9900"
                stroke-width="2"
              >
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
              {{ offers.length }} предложений
            </div>
          </div>

          <div class="offers-table">
            <div class="table-head">
              <div>Доставка</div>
              <div>Float</div>
              <div>Редкость</div>
              <div>Цена</div>
              <div>Действие</div>
            </div>

            <div
              class="table-row"
              v-for="(offer, index) in offers"
              :key="index"
              :style="{ animationDelay: index * 0.05 + 's' }"
            >
              <div><span class="instant-badge">⚡ Мгновенно</span></div>

              <div class="float-col">
                <span class="float-label-sm">{{ offer.float }}</span>
                <div class="mini-bar">
                  <div class="mini-bar__fill" :class="offer.float"></div>
                </div>
              </div>

              <div>
                <span :class="['rarity-chip', offer.rarity]">{{
                  offer.rarity
                }}</span>
              </div>

              <div class="offer-price">{{ offer.price }}<span>$</span></div>

              <div>
                <button class="buy-small" @click="addOfferToCart(offer)">
                  Купить
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="not-found">
        <div class="not-found__icon">🔍</div>
        <p>Товар не найден</p>
        <router-link to="/" class="not-found__btn"
          >Вернуться в маркет</router-link
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRoute } from "vue-router";
import { useCart } from "@/composables/useCart";
import { items, fetchItems } from "@/composables/useItems";
import Loader from "@/components/layouts/Loader.vue";

const route = useRoute();
const { add } = useCart();

const currentItem = ref(null);
const isLoading = ref(true);

onMounted(async () => {
  const id = route.params.id;
  let found = items.value.find((item) => String(item.id) === String(id));
  if (!found) {
    await fetchItems();
    found = items.value.find((item) => String(item.id) === String(id));
  }
  currentItem.value = found;
  isLoading.value = false;
});

const addToCart = () => {
  if (currentItem.value) add(currentItem.value);
  alert("Товар добавлен в корзину!");
};
const addOfferToCart = (offer) => {
  add(offer);
  alert("Товар добавлен в корзину!");
};

const selectFloat = (code) => {
  const found = items.value.find(
    (item) => item.title === currentItem.value.title && item.float === code,
  );

  if (found) {
    currentItem.value = found;
  }
};

const offers = computed(() => {
  if (!currentItem.value) return [];
  return items.value
    .filter(
      (item) =>
        String(item.id) !== String(currentItem.value.id) &&
        item.type === currentItem.value.type,
    )
    .slice(0, 6)
    .map((item) => ({
      ...item,
      price: Number(item.price),
      float: item.float || "FT",
      rarity: item.rarity || "classified",
    }));
});

const floatPercent = computed(() => {
  const map = { FN: 1, MW: 25.5, FT: 50.1, WW: 74.6, BS: 99.3 };
  return map[currentItem.value?.float] ?? 0;
});

const floatNames = {
  FN: "Прямо с завода",
  MW: "Немного поношенное",
  FT: "После полевых испытаний",
  WW: "Поношенное",
  BS: "Закалённое в боях",
};

const floatVariants = computed(() => {
  if (!currentItem.value) return [];

  return ["FT", "MW", "FN", "WW", "BS"].map((code) => {
    const filtered = items.value.filter(
      (item) => item.title === currentItem.value.title && item.float === code,
    );

    return {
      code,
      label: floatNames[code],
      count: filtered.length,
      minPrice: filtered.length
        ? Math.min(...filtered.map((i) => Number(i.price))).toFixed(2)
        : 0,
    };
  });
});
</script>

<style scoped lang="scss">
.item-detail-page {
  min-height: 100vh;
  color: #fff;
  background:
    radial-gradient(
      ellipse 60% 40% at 80% 0%,
      rgba(255, 153, 0, 0.07) 0%,
      transparent 60%
    ),
    radial-gradient(
      ellipse 50% 50% at 0% 80%,
      rgba(255, 80, 0, 0.05) 0%,
      transparent 60%
    ),
    #090909;
  padding: 28px 40px 80px;
}

@media (max-width: 900px) {
  .item-detail-page {
    padding: 18px 16px 60px;
  }
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #555;
  margin-bottom: 30px;
  flex-wrap: wrap;

  a {
    color: #ff9900;
    text-decoration: none;
    transition: 0.2s;
  }
  a:hover {
    color: #ffb74d;
  }
  .sep {
    color: #333;
  }
  .current {
    color: #aaa;
  }
}

.hero-section {
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 32px;
  align-items: start;
  margin-bottom: 40px;
}

@media (max-width: 1100px) {
  .hero-section {
    grid-template-columns: 1fr;
  }
}

.preview-card {
  position: relative;
  background: linear-gradient(160deg, #161616 0%, #111 100%);
  border: 1px solid #252525;
  border-radius: 28px;
  padding: 28px;
  overflow: hidden;
  transition: border-color 0.3s;

  &:hover {
    border-color: rgba(255, 153, 0, 0.3);
  }
}

.preview-card__bg-glow {
  position: absolute;
  inset: -60px;
  opacity: 0.04;
  filter: blur(60px);
  border-radius: 50%;
  pointer-events: none;
  background: radial-gradient(circle, #ff9900, transparent 70%);

  &.covert {
    background: radial-gradient(circle, #ef4444, transparent 70%);
  }
  &.classified {
    background: radial-gradient(circle, #ff4dd2, transparent 70%);
  }
  &.restricted {
    background: radial-gradient(circle, #8b5cf6, transparent 70%);
  }
  &.mil-spec {
    background: radial-gradient(circle, #3b82f6, transparent 70%);
  }
  &.knife {
    background: radial-gradient(circle, #f59e0b, transparent 70%);
  }
}

.delivery-badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 30px;
  background: rgba(16, 185, 129, 0.12);
  border: 1px solid rgba(16, 185, 129, 0.25);
  color: #10b981;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 24px;
}

.delivery-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  animation: pulse-dot 1.5s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4);
  }
  50% {
    box-shadow: 0 0 0 6px rgba(16, 185, 129, 0);
  }
}

.skin-wrapper {
  position: relative;
  display: flex;
  justify-content: center;
  margin-bottom: 24px;
}

.skin-shadow {
  position: absolute;
  bottom: -10px;
  width: 70%;
  height: 30px;
  background: rgba(255, 153, 0, 0.15);
  filter: blur(20px);
  border-radius: 50%;
}

.skin-image {
  width: 100%;
  max-height: 280px;
  object-fit: contain;
  transition:
    transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.5s;
  filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.5));

  .preview-card:hover & {
    transform: scale(1.06) translateY(-6px) rotate(-1.5deg);
    filter: drop-shadow(0 30px 50px rgba(255, 153, 0, 0.2));
  }
}

.preview-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 20px;
}

.mini-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 200px;
  gap: 6px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid #2a2a2a;
  background: #161616;
  color: #aaa;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.25s;
  text-decoration: none;

  &:hover {
    border-color: #ff9900;
    color: #ff9900;
    background: rgba(255, 153, 0, 0.06);
  }
}

.buy-box {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 14px;
  padding: 18px;
  background: rgba(255, 153, 0, 0.04);
  border: 1px solid rgba(255, 153, 0, 0.12);
  border-radius: 18px;
}

.price-main {
  font-size: 36px;
  font-weight: 900;
  color: #ff9900;
  line-height: 1;
  letter-spacing: -1px;

  span {
    font-size: 20px;
    margin-left: 2px;
  }
}

.price-steam {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #555;
  font-size: 12px;
  margin-top: 4px;
}

.buy-now {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 22px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #ff9900, #ff6200);
  color: #000;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  white-space: nowrap;
  transition: 0.25s;
  box-shadow: 0 12px 28px rgba(255, 153, 0, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 18px 35px rgba(255, 153, 0, 0.4);
  }

  &:active {
    transform: scale(0.97);
  }
}

.info-panel {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.item-meta-top {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.rarity-tag,
.wear-tag,
.type-tag {
  padding: 5px 14px;
  border-radius: 30px;
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.rarity-tag {
  color: #fff;
  &.consumer {
    background: #9ca3af;
  }
  &.industrial {
    background: #6ee7ff;
    color: #000;
  }
  &.mil-spec {
    background: #3b82f6;
  }
  &.restricted {
    background: #8b5cf6;
  }
  &.classified {
    background: #ff4dd2;
  }
  &.covert {
    background: #ef4444;
  }
  &.knife {
    background: #f59e0b;
    color: #000;
  }
}

.wear-tag {
  background: rgba(255, 153, 0, 0.12);
  border: 1px solid rgba(255, 153, 0, 0.25);
  color: #ff9900;
}

.type-tag {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  color: #888;
}

.item-title {
  font-size: 3rem;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -1.5px;
  background: linear-gradient(135deg, #fff 30%, #ff9900 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  padding-bottom: 10px;
  margin: 0;
}

.types-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 14px;

  @media (max-width: 1400px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 700px) {
  .item-title {
    font-size: 2rem;
  }
}

.item-subtitle {
  color: #555;
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
}

.stats-card {
  background: linear-gradient(160deg, #141414, #0f0f0f);
  border: 1px solid #1f1f1f;
  border-radius: 22px;
  padding: 22px;
}

.stats-card__header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 700;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-bottom: 20px;
}

.float-section {
  margin-bottom: 22px;
}

.float-labels {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;

  span {
    font-size: 11px;
    font-weight: 700;
    color: #444;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    transition: 0.2s;

    &.active {
      color: #ff9900;
    }
  }
}

.float-bar {
  position: relative;
  height: 10px;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    #22c55e 0%,
    #eab308 30%,
    #ff9900 55%,
    #ef4444 85%,
    #7f1d1d 100%
  );
  overflow: visible;
}

.float-bar__fill {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  border-radius: 999px;
}

.float-pointer {
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.float-pointer__dot {
  width: 18px;
  height: 18px;
  background: #fff;
  border-radius: 50%;
  border: 3px solid #ff9900;
  box-shadow:
    0 0 0 4px rgba(255, 153, 0, 0.2),
    0 4px 12px rgba(0, 0, 0, 0.5);
}

.float-pointer__label {
  font-size: 10px;
  font-weight: 800;
  color: #ff9900;
  margin-top: 4px;
}

.stat-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  background: #1a1a1a;
  border-radius: 14px;
  overflow: hidden;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 16px;
  background: #0f0f0f;
}

.stat-label {
  font-size: 11px;
  color: #555;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  font-weight: 600;
}

.stat-val {
  font-size: 15px;
  font-weight: 800;
  color: #fff;
}

.rarity-text {
  &.consumer {
    color: #9ca3af;
  }
  &.industrial {
    color: #6ee7ff;
  }
  &.mil-spec {
    color: #3b82f6;
  }
  &.restricted {
    color: #8b5cf6;
  }
  &.classified {
    color: #ff4dd2;
  }
  &.covert {
    color: #ef4444;
  }
  &.knife {
    color: #f59e0b;
  }
}

.category-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.category-label {
  font-size: 13px;
  color: #555;
}

.category-chip {
  padding: 6px 16px;
  border-radius: 30px;
  border: 1px solid #2a2a2a;
  background: #131313;
  color: #aaa;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.25s;
  text-transform: capitalize;

  &:hover {
    border-color: #ff9900;
    color: #ff9900;
    background: rgba(255, 153, 0, 0.05);
  }
}

.section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 800;
  color: #fff;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.offers-types {
  margin-bottom: 32px;

  .section-title {
    margin-bottom: 16px;
  }
}

.type-card {
  position: relative;
  padding: 22px;
  border-radius: 20px;
  background: linear-gradient(160deg, #141414, #0f0f0f);
  border: 1px solid #1e1e1e;
  cursor: pointer;
  transition: 0.3s;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255, 153, 0, 0.05), transparent);
    opacity: 0;
    transition: 0.3s;
  }

  &:hover {
    border-color: #2e2e2e;
    transform: translateY(-3px);
    &::before {
      opacity: 1;
    }
  }

  &.active {
    border-color: rgba(255, 153, 0, 0.4);
    &::before {
      opacity: 1;
    }
  }

  .type-card__icon {
    font-size: 26px;
    margin-bottom: 10px;
  }

  span {
    display: block;
    color: #888;
    font-size: 13px;
    margin-bottom: 8px;
  }
  strong {
    display: block;
    font-size: 17px;
    font-weight: 800;
    color: #fff;
    margin-bottom: 4px;
  }
  small {
    color: #ff9900;
    font-weight: 700;
    font-size: 14px;
  }
}

.offers-section {
  margin-bottom: 20px;
}

.offers-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.offers-table {
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid #1a1a1a;
}

.table-head {
  display: grid;
  grid-template-columns: 160px 1fr 160px 140px 160px;
  gap: 14px;
  padding: 14px 22px;
  background: #0d0d0d;
  color: #444;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.8px;

  @media (max-width: 900px) {
    display: none;
  }
}

.table-row {
  display: grid;
  grid-template-columns: 160px 1fr 160px 140px 160px;
  gap: 14px;
  align-items: center;
  padding: 16px 22px;
  background: #0f0f0f;
  border-top: 1px solid #161616;
  transition: background 0.2s;
  animation: rowIn 0.4s both;

  &:hover {
    background: #141414;
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    padding: 14px;
    border-radius: 14px;
    border: 1px solid #1a1a1a;
    margin-bottom: 8px;
  }
}

@keyframes rowIn {
  from {
    opacity: 0;
    transform: translateX(-8px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.instant-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 12px;
  border-radius: 30px;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.2);
  color: #10b981;
  font-size: 12px;
  font-weight: 700;
}

.float-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.float-label-sm {
  font-size: 13px;
  font-weight: 700;
  color: #ddd;
}

.mini-bar {
  height: 5px;
  border-radius: 999px;
  width: 100%;
  background: #1a1a1a;
  overflow: hidden;
}

.mini-bar__fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #22c55e, #ff9900);

  &.FN {
    width: 10%;
  }
  &.MW {
    width: 28%;
  }
  &.FT {
    width: 50%;
  }
  &.WW {
    width: 72%;
  }
  &.BS {
    width: 92%;
  }
}

.rarity-chip {
  padding: 4px 12px;
  border-radius: 30px;
  font-size: 11px;
  font-weight: 800;
  color: #fff;
  text-transform: capitalize;

  &.consumer {
    background: #9ca3af;
    color: #000;
  }
  &.industrial {
    background: #6ee7ff;
    color: #000;
  }
  &.mil-spec {
    background: #3b82f6;
  }
  &.restricted {
    background: #8b5cf6;
  }
  &.classified {
    background: #ff4dd2;
  }
  &.covert {
    background: #ef4444;
  }
  &.knife {
    background: #f59e0b;
    color: #000;
  }
}

.offer-price {
  font-size: 22px;
  font-weight: 900;
  color: #ff9900;
  letter-spacing: -0.5px;

  span {
    font-size: 15px;
  }
}

.buy-small {
  width: 100%;
  height: 40px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #ff9900, #ff6200);
  color: #000;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  transition: 0.25s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(255, 153, 0, 0.3);
  }
}

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 20px;
  gap: 16px;
  text-align: center;

  .not-found__icon {
    font-size: 60px;
  }
  p {
    color: #555;
    font-size: 18px;
  }

  .not-found__btn {
    padding: 12px 28px;
    border-radius: 14px;
    background: linear-gradient(135deg, #ff9900, #ff6200);
    color: #000;
    font-weight: 800;
    text-decoration: none;
    transition: 0.25s;

    &:hover {
      transform: translateY(-2px);
    }
  }
}
</style>
