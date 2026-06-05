<template>
  <div class="upgrader-page">
    <div class="upgrader-header">
      <h1 class="upgrader-logo">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#ff9900">
          <path d="M12 2L8 8H4l4 4-1.5 6L12 15l5.5 3L16 12l4-4h-4L12 2z" />
        </svg>
        UPGRADER
      </h1>
    </div>

    <div class="arena">
      <div class="arena-panel">
        <div class="panel-title">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ff9900"
            stroke-width="2"
          >
            <path
              d="M20 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"
            />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          </svg>
          Ваш предмет
        </div>

        <div
          class="item-slot"
          :class="{
            'has-item': selectedFromInventory,
            'slot-glow': selectedFromInventory,
          }"
          @click="selectedFromInventory ? clearFrom() : null"
        >
          <template v-if="selectedFromInventory">
            <div
              :class="['slot-rarity-bar', selectedFromInventory.rarity]"
            ></div>
            <img :src="selectedFromInventory.image" class="slot-img" />
            <div class="slot-name">{{ selectedFromInventory.title }}</div>
            <div class="slot-price">{{ selectedFromInventory.price }}$</div>
            <div class="slot-remove">✕ Убрать</div>
          </template>
          <template v-else>
            <div class="slot-empty">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#333"
                stroke-width="1.5"
              >
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
              <span>Выберите предмет<br />из инвентаря</span>
            </div>
          </template>
        </div>

        <div class="panel-value" v-if="selectedFromInventory">
          <span>Ваша ставка:</span>
          <strong>{{ selectedFromInventory.price }}$</strong>
        </div>
      </div>

      <div class="wheel-zone">
        <div class="wheel-container" :class="{ spinning: isSpinning }">
          <svg class="wheel-ring" viewBox="0 0 300 300">
            <defs>
              <linearGradient
                id="ringGradWin"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stop-color="#ff9900" />
                <stop offset="100%" stop-color="#ff5500" />
              </linearGradient>
              <linearGradient
                id="ringGradLose"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stop-color="#1a1a1a" />
                <stop offset="100%" stop-color="#222" />
              </linearGradient>
            </defs>
            <circle
              cx="150"
              cy="150"
              r="130"
              fill="none"
              stroke="#1a1a1a"
              stroke-width="18"
            />
            <circle
              cx="150"
              cy="150"
              r="130"
              fill="none"
              stroke="url(#ringGradWin)"
              stroke-width="18"
              stroke-linecap="round"
              :stroke-dasharray="winArcLength + ' ' + 2 * Math.PI * 130"
              stroke-dashoffset="0"
              transform="rotate(-90 150 150)"
              style="transition: stroke-dasharray 0.5s ease"
            />
            <g v-for="i in 36" :key="i">
              <line
                :x1="150 + 118 * Math.cos(((i * 10 - 90) * Math.PI) / 180)"
                :y1="150 + 118 * Math.sin(((i * 10 - 90) * Math.PI) / 180)"
                :x2="150 + 128 * Math.cos(((i * 10 - 90) * Math.PI) / 180)"
                :y2="150 + 128 * Math.sin(((i * 10 - 90) * Math.PI) / 180)"
                stroke="#333"
                stroke-width="1"
              />
            </g>
          </svg>

          <div class="wheel-center">
            <div class="wheel-logo" :class="{ 'wheel-spin-anim': isSpinning }">
              <svg width="52" height="52" viewBox="0 0 24 24" fill="#ff9900">
                <path
                  d="M12 2L8.5 9H3l5 4.5L6 21l6-3.5 6 3.5-2-7.5L21 9h-5.5L12 2z"
                />
              </svg>
            </div>
            <div
              class="wheel-chance"
              v-if="selectedFromInventory && selectedTarget"
            >
              <span class="chance-num" :class="chanceColor"
                >{{ winChance }}%</span
              >
              <span class="chance-label">шанс</span>
            </div>
            <div class="wheel-idle" v-else>
              <span>UPGRADE</span>
            </div>
          </div>

          <div class="wheel-pointer">
            <svg width="20" height="28" viewBox="0 0 20 28">
              <polygon points="10,28 0,0 20,0" fill="#ff9900" />
            </svg>
          </div>
        </div>

        <button
          class="upgrade-btn"
          :class="{ disabled: !canUpgrade, spinning: isSpinning }"
          @click="doUpgrade"
          :disabled="!canUpgrade || isSpinning"
        >
          <template v-if="isSpinning">
            <span class="spin-dots">
              <span></span><span></span><span></span>
            </span>
            Крутится...
          </template>
          <template v-else>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 2L8.5 9H3l5 4.5L6 21l6-3.5 6 3.5-2-7.5L21 9h-5.5L12 2z"
              />
            </svg>
            Прокачать
          </template>
        </button>

        <transition name="result-fade">
          <div v-if="result" :class="['result-overlay', result.type]">
            <div class="result-icon">
              {{ result.type === "win" ? "🎉" : "💀" }}
            </div>
            <div class="result-text">
              {{ result.type === "win" ? "ПОБЕДА!" : "ПРОИГРЫШ" }}
            </div>
            <div class="result-sub">
              <template v-if="result.type === 'win'">
                {{ result.profit.toLocaleString() }} $
              </template>
              <template v-else> {{ result.loss.toLocaleString() }} $ </template>
            </div>
          </div>
        </transition>
      </div>

      <div class="arena-panel">
        <div class="panel-title">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ff9900"
            stroke-width="2"
          >
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
          </svg>
          Цель апгрейда
        </div>

        <div
          class="item-slot"
          :class="{
            'has-item': selectedTarget,
            'slot-glow': selectedTarget,
            'slot-target': true,
          }"
          @click="selectedTarget ? clearTarget() : null"
        >
          <template v-if="selectedTarget">
            <div :class="['slot-rarity-bar', selectedTarget.rarity]"></div>
            <img :src="selectedTarget.image" class="slot-img" />
            <div class="slot-name">{{ selectedTarget.title }}</div>
            <div class="slot-price">{{ selectedTarget.price }}$</div>
            <div class="slot-remove">✕ Убрать</div>
          </template>
          <template v-else>
            <div class="slot-empty">
              <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#333"
                stroke-width="1.5"
              >
                <circle cx="12" cy="12" r="9" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
              <span>Выберите предмет<br />для апгрейда</span>
            </div>
          </template>
        </div>

        <div class="panel-value" v-if="selectedTarget">
          <span>Награда:</span>
          <strong>{{ selectedTarget.price }}$</strong>
        </div>
      </div>
    </div>

    <div class="bottom-section">
      <div class="bottom-panel">
        <div class="bottom-panel__header">
          <div class="tabs">
            <button
              :class="['tab', { active: activeTab === 'inventory' }]"
              @click="activeTab = 'inventory'"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
              </svg>
              Инвентарь
            </button>
          </div>
        </div>

        <div v-if="!inventory.length" class="empty-inv">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#333"
            stroke-width="1.5"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
          </svg>
          <span>Инвентарь пуст.<br />Купите предметы в Market.</span>
        </div>

        <div class="items-grid" v-else>
          <div
            v-for="item in inventory"
            :key="item.id"
            :class="[
              'grid-item',
              {
                selected: String(selectedFromInventory?.id) === String(item.id),
              },
            ]"
            @click="selectFrom(item)"
          >
            <div :class="['grid-item__rarity', item.rarity]"></div>
            <img :src="item.image" class="grid-item__img" />
            <div class="grid-item__name">{{ item.title }}</div>
            <div class="grid-item__price">{{ item.price }}$</div>
          </div>
        </div>
      </div>

      <div class="bottom-panel">
        <div class="bottom-panel__header">
          <div class="tabs">
            <button
              :class="['tab', { active: activeTab2 === 'market' }]"
              @click="activeTab2 = 'market'"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path
                  d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"
                />
              </svg>
              Маркет
            </button>
          </div>
          <div class="market-filter">
            <input
              v-model="marketSearch"
              placeholder="Поиск..."
              class="market-search"
            />
          </div>
        </div>

        <div v-if="!filteredMarket.length" class="empty-inv">
          <span>Ничего не найдено</span>
        </div>

        <div class="items-grid" v-else>
          <div
            v-for="item in filteredMarket"
            :key="item.id"
            :class="[
              'grid-item',
              {
                selected: String(selectedTarget?.id) === String(item.id),
                unaffordable: !canAffordTarget(item),
              },
            ]"
            @click="selectTarget(item)"
          >
            <div :class="['grid-item__rarity', item.rarity]"></div>
            <img :src="item.image" class="grid-item__img" />
            <div class="grid-item__name">{{ item.title }}</div>
            <div class="grid-item__price">{{ item.price }}$</div>
            <div class="grid-item__chance" v-if="selectedFromInventory">
              {{ getChance(selectedFromInventory.price, item.price) }}%
            </div>
          </div>
        </div>
      </div>
    </div>

    <transition name="toast">
      <div v-if="toast" :class="['toast', toast.type]">
        {{ toast.msg }}
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import {
  items,
  fetchItems,
  inventory,
  addToInventory,
  removeFromInventory,
} from "@/composables/useItems";

onMounted(fetchItems);

const activeTab = ref("inventory");
const activeTab2 = ref("market");
const marketSearch = ref("");
const activeMultiplier = ref("x2");
const multipliers = ["x2", "x4", "x8", "35%", "55%", "75%"];

const selectedFromInventory = ref(null);
const selectedTarget = ref(null);
const isSpinning = ref(false);
const result = ref(null);
const toast = ref(null);

const selectFrom = (item) => {
  if (isSpinning.value) return;
  selectedFromInventory.value = item;
  result.value = null;
};

const clearFrom = () => {
  if (isSpinning.value) return;
  selectedFromInventory.value = null;
  result.value = null;
};

const selectTarget = (item) => {
  if (isSpinning.value) return;
  selectedTarget.value = item;
  result.value = null;
};

const clearTarget = () => {
  if (isSpinning.value) return;
  selectedTarget.value = null;
  result.value = null;
};

const setMultiplier = (m) => {
  activeMultiplier.value = m;
};

const getChance = (yourPrice, targetPrice) => {
  if (!yourPrice || !targetPrice) return 0;
  const raw = (Number(yourPrice) / Number(targetPrice)) * 100 * 0.85;
  return Math.min(95, Math.max(2, Math.round(raw)));
};

const winChance = computed(() => {
  if (!selectedFromInventory.value || !selectedTarget.value) return 0;
  return getChance(
    selectedFromInventory.value.price,
    selectedTarget.value.price,
  );
});

const chanceColor = computed(() => {
  if (winChance.value >= 60) return "chance-high";
  if (winChance.value >= 30) return "chance-mid";
  return "chance-low";
});

const canAffordTarget = (item) => {
  if (!selectedFromInventory.value) return true;
  return getChance(selectedFromInventory.value.price, item.price) >= 2;
};

const winArcLength = computed(() => {
  return (winChance.value / 100) * (2 * Math.PI * 130);
});

const canUpgrade = computed(
  () =>
    selectedFromInventory.value && selectedTarget.value && !isSpinning.value,
);

const filteredMarket = computed(() => {
  let data = items.value;
  if (marketSearch.value.trim()) {
    data = data.filter((i) =>
      i.title?.toLowerCase().includes(marketSearch.value.toLowerCase()),
    );
  }
  return data.slice(0, 40);
});

const showToast = (msg, type = "info") => {
  toast.value = { msg, type };
  setTimeout(() => (toast.value = null), 2500);
};

const doUpgrade = async () => {
  if (!canUpgrade.value) return;

  isSpinning.value = true;
  result.value = null;

  const fromItem = selectedFromInventory.value;
  const targetItem = selectedTarget.value;
  const profit = Math.round(targetItem.price - fromItem.price);

  await new Promise((r) => setTimeout(r, 2800));

  const chance = winChance.value;
  const roll = Math.random() * 100;
  const won = roll < chance;

  isSpinning.value = false;

  if (won) {
    result.value = {
      type: "win",
      profit: profit,
    };

    removeFromInventory(String(fromItem.id));
    addToInventory(targetItem);

    showToast(`🎉 Победа! Получен: ${targetItem.title}`, "win");

    selectedFromInventory.value = null;
    selectedTarget.value = null;
  } else {
    result.value = {
      type: "lose",
      loss: fromItem.price,
    };

    removeFromInventory(String(fromItem.id));
    showToast(`💀 Проигрыш. Предмет потерян.`, "lose");

    selectedFromInventory.value = null;
    selectedTarget.value = null;
  }

  setTimeout(() => {
    result.value = null;
  }, 3000);
};
</script>

<style scoped lang="scss">
.upgrader-page {
  min-height: 100vh;
  background:
    radial-gradient(
      ellipse 80% 40% at 50% -10%,
      rgba(255, 153, 0, 0.07),
      transparent 60%
    ),
    #080808;
  color: #fff;
  padding: 24px 24px 60px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.upgrader-header {
  display: flex;
  justify-content: center;
}

.upgrader-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 26px;
  font-weight: 900;
  letter-spacing: 3px;
  color: #ff9900;
  text-shadow: 0 0 30px rgba(255, 153, 0, 0.3);
  margin: 0;
}

.arena {
  display: grid;
  grid-template-columns: 1fr 340px 1fr;
  gap: 20px;
  align-items: start;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

@media (max-width: 900px) {
  .arena {
    grid-template-columns: 1fr;
  }
  .wheel-zone {
    order: -1;
  }
}

.arena-panel {
  background: linear-gradient(160deg, #131313, #0d0d0d);
  border: 1px solid #1e1e1e;
  border-radius: 24px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.panel-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 0.8px;
}

.item-slot {
  position: relative;
  aspect-ratio: 1;
  border-radius: 20px;
  border: 2px dashed #222;
  background: #0c0c0c;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  overflow: hidden;
  transition: 0.3s;

  &.has-item {
    border-style: solid;
    border-color: rgba(255, 153, 0, 0.3);

    &:hover .slot-remove {
      opacity: 1;
    }
    &:hover .slot-img {
      opacity: 0.5;
      transform: scale(1.05);
    }
  }

  &.slot-glow {
    box-shadow:
      0 0 40px rgba(255, 153, 0, 0.08),
      inset 0 0 30px rgba(255, 153, 0, 0.03);
  }

  &.slot-target.has-item {
    border-color: rgba(255, 80, 0, 0.4);
    box-shadow:
      0 0 40px rgba(255, 80, 0, 0.1),
      inset 0 0 30px rgba(255, 80, 0, 0.04);
  }
}

.slot-rarity-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 4px;

  &.consumer {
    background: #9ca3af;
  }
  &.industrial {
    background: #6ee7ff;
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
  }
}

.slot-img {
  width: 80%;
  height: 70%;
  object-fit: contain;
  transition: 0.3s;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.5));
}

.slot-name {
  font-size: 13px;
  font-weight: 700;
  color: #ddd;
  text-align: center;
  padding: 0 8px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.slot-price {
  font-size: 18px;
  font-weight: 900;
  color: #ff9900;
}

.slot-remove {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 13px;
  font-weight: 700;
  color: #ef4444;
  background: rgba(0, 0, 0, 0.7);
  padding: 8px 16px;
  border-radius: 10px;
  opacity: 0;
  transition: 0.25s;
  pointer-events: none;
  white-space: nowrap;
}

.slot-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: #333;
  font-size: 12px;
  text-align: center;
  line-height: 1.5;
}

.panel-value {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  background: rgba(255, 153, 0, 0.05);
  border: 1px solid rgba(255, 153, 0, 0.1);
  border-radius: 12px;
  font-size: 13px;
  color: #888;

  strong {
    color: #ff9900;
    font-size: 18px;
    font-weight: 900;
  }
}

.wheel-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  position: relative;
}

.mult-btn {
  padding: 7px 14px;
  border-radius: 10px;
  border: 1px solid #2a2a2a;
  background: #111;
  color: #777;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    border-color: #ff9900;
    color: #ff9900;
  }
  &.active {
    background: rgba(255, 153, 0, 0.1);
    border-color: rgba(255, 153, 0, 0.4);
    color: #ff9900;
  }
}

.wheel-container {
  position: relative;
  width: 300px;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;

  &.spinning .wheel-ring {
    animation: wheelSpin 2.8s cubic-bezier(0.2, 0, 0.1, 1) forwards;
  }
}

.wheel-ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

@keyframes wheelSpin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(1440deg);
  }
}

.wheel-center {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 180px;
  height: 180px;
  background: radial-gradient(circle, #161616, #0a0a0a);
  border-radius: 50%;
  border: 1px solid #252525;
  box-shadow:
    0 0 40px rgba(0, 0, 0, 0.6),
    inset 0 0 20px rgba(0, 0, 0, 0.4);
  gap: 6px;
  z-index: 2;
}

.wheel-logo {
  transition: 0.3s;

  &.wheel-spin-anim {
    animation: logoPulse 0.3s ease-in-out infinite alternate;
  }
}

@keyframes logoPulse {
  from {
    transform: scale(1);
    filter: drop-shadow(0 0 8px rgba(255, 153, 0, 0.3));
  }
  to {
    transform: scale(1.15);
    filter: drop-shadow(0 0 20px rgba(255, 153, 0, 0.7));
  }
}

.wheel-chance {
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
}

.chance-num {
  font-size: 28px;
  font-weight: 900;
  letter-spacing: -1px;

  &.chance-high {
    color: #22c55e;
  }
  &.chance-mid {
    color: #ff9900;
  }
  &.chance-low {
    color: #ef4444;
  }
}

.chance-label {
  font-size: 11px;
  color: #555;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  margin-top: 2px;
}

.wheel-idle span {
  font-size: 15px;
  font-weight: 900;
  letter-spacing: 3px;
  color: #333;
}

.wheel-pointer {
  position: absolute;
  bottom: -4px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  filter: drop-shadow(0 0 8px rgba(255, 153, 0, 0.5));
}

.upgrade-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  height: 56px;
  border: none;
  border-radius: 16px;
  background: linear-gradient(135deg, #ff9900, #ff5500);
  color: #000;
  font-size: 17px;
  font-weight: 900;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: 0.25s;
  box-shadow: 0 14px 30px rgba(255, 153, 0, 0.25);

  &:hover:not(.disabled):not(.spinning) {
    transform: translateY(-2px);
    box-shadow: 0 20px 40px rgba(255, 153, 0, 0.35);
  }

  &.disabled {
    background: #1a1a1a;
    color: #444;
    box-shadow: none;
    cursor: not-allowed;
  }

  &.spinning {
    background: linear-gradient(135deg, #553300, #221100);
    color: #ff9900;
    cursor: not-allowed;
  }
}

.spin-dots {
  display: flex;
  gap: 4px;

  span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #ff9900;
    animation: dotBounce 0.6s ease-in-out infinite;

    &:nth-child(2) {
      animation-delay: 0.1s;
    }
    &:nth-child(3) {
      animation-delay: 0.2s;
    }
  }
}

@keyframes dotBounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

.result-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  z-index: 10;
  pointer-events: none;

  &.win {
    background: radial-gradient(
      circle,
      rgba(34, 197, 94, 0.2),
      rgba(34, 197, 94, 0.05)
    );
  }
  &.lose {
    background: radial-gradient(
      circle,
      rgba(239, 68, 68, 0.2),
      rgba(239, 68, 68, 0.05)
    );
  }
}

.result-icon {
  font-size: 42px;
}

.result-text {
  font-size: 22px;
  font-weight: 900;
  letter-spacing: 2px;

  &.win {
    color: #22c55e;
  }
  &.lose {
    color: #ef4444;
  }
}

.result-sub {
  font-size: 16px;
  font-weight: 700;
  color: #aaa;
  margin-top: 4px;
}

.result-fade-enter-active,
.result-fade-leave-active {
  transition: all 0.4s ease;
}
.result-fade-enter-from,
.result-fade-leave-to {
  opacity: 0;
  transform: scale(0.8);
}

.bottom-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
}

.bottom-panel {
  background: linear-gradient(160deg, #111, #0c0c0c);
  border: 1px solid #1a1a1a;
  border-radius: 22px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.bottom-panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  border-bottom: 1px solid #181818;
  gap: 12px;
}

.tabs {
  display: flex;
  gap: 8px;
}

.tab {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  color: #666;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: 0.2s;

  &.active {
    background: rgba(255, 153, 0, 0.1);
    border-color: rgba(255, 153, 0, 0.2);
    color: #ff9900;
  }
  &:hover:not(.active) {
    color: #aaa;
    background: #151515;
  }
}

.market-filter {
  flex: 1;
  display: flex;
  justify-content: flex-end;
}

.market-search {
  padding: 8px 14px;
  background: #151515;
  border: 1px solid #232323;
  border-radius: 10px;
  color: #fff;
  font-size: 13px;
  outline: none;
  width: 160px;
  transition: 0.2s;

  &:focus {
    border-color: rgba(255, 153, 0, 0.4);
  }
  &::placeholder {
    color: #444;
  }
}

.empty-inv {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 50px 20px;
  color: #444;
  font-size: 13px;
  text-align: center;
  line-height: 1.6;
}

.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  gap: 10px;
  padding: 16px;
  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 5px;
  }
  &::-webkit-scrollbar-track {
    background: #0d0d0d;
  }
  &::-webkit-scrollbar-thumb {
    background: #ff9900;
    border-radius: 10px;
  }
}

.grid-item {
  position: relative;
  background: #0f0f0f;
  border: 1px solid #1e1e1e;
  border-radius: 14px;
  padding: 10px 8px 8px;
  cursor: pointer;
  transition: 0.25s;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  overflow: hidden;

  &:hover {
    border-color: rgba(255, 153, 0, 0.3);
    background: #141414;
    transform: translateY(-2px);
  }

  &.selected {
    border-color: rgba(255, 153, 0, 0.6);
    background: rgba(255, 153, 0, 0.06);
    box-shadow: 0 0 20px rgba(255, 153, 0, 0.1);
  }

  &.unaffordable {
    opacity: 0.4;
    cursor: not-allowed;
    &:hover {
      transform: none;
      border-color: #1e1e1e;
      background: #0f0f0f;
    }
  }
}

.grid-item__rarity {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;

  &.consumer {
    background: #9ca3af;
  }
  &.industrial {
    background: #6ee7ff;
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
  }
}

.grid-item__img {
  width: 100%;
  height: 90px;
  object-fit: contain;
  object-position: center;
  padding: 4px;
  transform: scale(1.25);
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.4));
}

.grid-item__name {
  font-size: 10px;
  font-weight: 700;
  color: #aaa;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
  padding: 0 4px;
}

.grid-item__price {
  font-size: 13px;
  font-weight: 900;
  color: #ff9900;
}

.grid-item__chance {
  position: absolute;
  top: 6px;
  right: 6px;
  font-size: 9px;
  font-weight: 800;
  color: #fff;
  background: rgba(0, 0, 0, 0.7);
  padding: 2px 5px;
  border-radius: 6px;
}

.toast {
  position: fixed;
  bottom: 30px;
  left: 50%;
  transform: translateX(-50%);
  padding: 14px 28px;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 700;
  z-index: 7;
  pointer-events: none;

  &.win {
    background: rgba(34, 197, 94, 0.15);
    border: 1px solid rgba(34, 197, 94, 0.3);
    color: #22c55e;
  }
  &.lose {
    background: rgba(239, 68, 68, 0.15);
    border: 1px solid rgba(239, 68, 68, 0.3);
    color: #ef4444;
  }
  &.info {
    background: rgba(255, 153, 0, 0.12);
    border: 1px solid rgba(255, 153, 0, 0.25);
    color: #ff9900;
  }
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}
</style>
