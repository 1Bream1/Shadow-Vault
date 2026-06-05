<script setup>
import Card from "@/components/Card.vue";
import ConfirmModal from "@/components/ConfirmModal.vue";
import EditModal from "@/components/EditModal.vue";
import { items, deleteItem, updateItem } from "@/composables/useItems";
import { ref, computed, watch, onMounted, onUnmounted } from "vue";

const showConfirm = ref(false);
const showEditModal = ref(false);
const productToDelete = ref(null);
const productToEdit = ref(null);
const search = ref("");
const sort = ref("default");
const selectedFloat = ref("all");
const selectedRarity = ref("all");
const selectedType = ref("all");
const selectedModel = ref("all");

const slides = [
  new URL("../assets/images/banner1.png", import.meta.url).href,
  new URL("../assets/images/banner2.png", import.meta.url).href,
  new URL("../assets/images/banner3.png", import.meta.url).href,
];

const currentSlide = ref(0);
let timeout = null;

const startSlider = () => {
  clearTimeout(timeout);
  timeout = setTimeout(() => {
    nextSlide();
  }, 5000);
};

const resetSlider = () => {
  clearTimeout(timeout);
  startSlider();
};

const nextSlide = () => {
  currentSlide.value = (currentSlide.value + 1) % slides.length;
  resetSlider();
};

const prevSlide = () => {
  currentSlide.value = (currentSlide.value - 1 + slides.length) % slides.length;
  resetSlider();
};

onMounted(() => {
  startSlider();
});

onUnmounted(() => {
  clearTimeout(timeout);
});

const stopSlider = () => {
  clearTimeout(timeout);
  timeout = null;
};

const resumeSlider = () => {
  if (!timeout) {
    startSlider();
  }
};

const openDeleteConfirm = (id) => {
  const product = items.value.find((p) => String(p.id) === String(id));
  if (product) {
    productToDelete.value = {
      id: product.id,
      title: product.title || "этот товар",
    };
    showConfirm.value = true;
  }
};

const confirmDelete = async () => {
  if (!productToDelete.value) return;
  try {
    await deleteItem(productToDelete.value.id);
    showConfirm.value = false;
    productToDelete.value = null;
  } catch (error) {
    alert("Не удалось удалить товар");
  }
};

const cancelDelete = () => {
  showConfirm.value = false;
  productToDelete.value = null;
};

const handleEdit = (item) => {
  productToEdit.value = { ...item };
  showEditModal.value = true;
};

const handleUpdate = async (updatedProduct) => {
  try {
    await updateItem(updatedProduct);
    showEditModal.value = false;
    productToEdit.value = null;
  } catch (error) {
    alert("Не удалось сохранить изменения");
  }
};

const scrollToCatalog = () => {
  document.querySelector(".cards-container").scrollIntoView({
    behavior: "smooth",
  });
};

const filteredItems = computed(() => {
  let data = [...items.value];

  if (search.value.trim()) {
    data = data.filter((item) =>
      (item.title || "").toLowerCase().includes(search.value.toLowerCase()),
    );
  }

  if (selectedFloat.value !== "all") {
    data = data.filter((item) => item.float === selectedFloat.value);
  }

  if (selectedRarity.value !== "all") {
    data = data.filter((item) => item.rarity === selectedRarity.value);
  }

  if (sort.value === "cheap") {
    data.sort((a, b) => a.price - b.price);
  }

  if (sort.value === "expensive") {
    data.sort((a, b) => b.price - a.price);
  }

  if (sort.value === "az") {
    data.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (selectedType.value !== "all") {
    data = data.filter((item) => item.type === selectedType.value);
  }

  if (selectedModel.value !== "all") {
    data = data.filter((item) => item.model === selectedModel.value);
  }
  return data;
});

const modelsByType = {
  gloves: [
    "Bloodhound Gloves",
    "Broken Fang Gloves",
    "Driver Gloves",
    "Hand Wraps",
    "Hydra Gloves",
    "Moto Gloves",
    "Specialist Gloves",
    "Sport Gloves",
  ],
  knife: [
    "Bayonet",
    "Bowie Knife",
    "Butterfly Knife",
    "Classic Knife",
    "Falchion Knife",
    "Flip Knife",
    "Gut Knife",
    "Huntsmen Knife",
    "Karambit ",
    "Kukri Knife",
    "M9 Bayonet",
    "Navaja Knife",
    "Nomad Knife",
    "Poracord Knife",
    "Shadow Daggers",
    "Skeleton Knife",
    "Stiletto Knife",
    "Survival Knife",
    "Talon Knife",
    "Ursus Knife",
  ],
  pistol: [
    "CZ75-Auto",
    "Desert Eagle",
    "Dual Berettas",
    "Five-SeveN",
    "Glock-18",
    "P2000",
    "P250",
    "R8 Revolver",
    "Tec-9",
    "USP-S",
  ],
  rifle: ["AK-47", "AUG", "FAMAS", "Galil AR", "M4A1-S", "M4A4", "SG 553"],
  sniper: ["AWP", "G3SG1", "SCAR-20", "SSG 08"],
  smg: ["MAC-10", "MP5-SD", "MP7", "MP9", "P90", "PP-Bizon", "UMP-45"],
  shotgun: ["MAG-7", "Nova", "Sawed-Off", "XM1014"],
  lmg: ["M249", "Negev"],
  sticker: [
    "10 Year Birthday",
    "2020 RMR",
    "2021 Community",
    "Ambush",
    "Antwerp 2022",
    "Atlanta 2017",
    "Austin 2025",
    "Battlefield 2042",
  ],
  other: [
    "Agent",
    "Charm",
    "Container",
    "Gift",
    "Graffiti",
    "Key",
    "Music Kit",
    "Zeus x27",
  ],
};

const availableModels = computed(() => modelsByType[selectedType.value] || []);

watch(selectedType, () => {
  selectedModel.value = availableModels.value[0] || "all";
});
</script>

<template>
  <div class="home">
    <div class="homeBanner">
      <div class="homeBanner_container">
        <div class="homeBanner_left">
          <h1 class="homeBanner_left-title">
            Shadow Vault<br />
            <span>Market</span>
          </h1>
          <p class="homeBanner_left-desc">
            Лучшие скины и предметы по самым выгодным ценам.
          </p>
          <p class="homeBanner_left-text">
            >•< Быстрая доставка >•< <br />
            >•< Низкие комиссии >•< <br />
            >•< Никакого риска >•<
          </p>
          <button class="homeBanner_left-button" @click="scrollToCatalog">
            Перейти к товарам
          </button>
        </div>

        <div class="homeBanner_right">
          <div
            class="slider"
            @mouseenter="stopSlider"
            @mouseleave="resumeSlider"
          >
            <div
              class="slider-track"
              :style="{ transform: `translateX(-${currentSlide * 100}%)` }"
            >
              <div
                class="slide"
                v-for="(slide, index) in slides"
                :key="index"
                :class="{ active: index === currentSlide }"
              >
                <img :src="slide" class="banner-image" />
              </div>
            </div>

            <button class="slider-btn left" @click="prevSlide">‹</button>
            <button class="slider-btn right" @click="nextSlide">›</button>

            <div class="dots">
              <span
                v-for="(slide, index) in slides"
                :key="index"
                :class="['dot', { active: index === currentSlide }]"
                @click="currentSlide = index"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="catalog">
      <aside class="filters-sidebar">
        <input
          v-model="search"
          type="text"
          placeholder="Поиск товара..."
          class="search-input"
        />

        <select v-model="sort" class="sort-select">
          <option value="default">По умолчанию</option>
          <option value="cheap">Сначала дешёвые</option>
          <option value="expensive">Сначала дорогие</option>
          <option value="az">По алфавиту</option>
        </select>

        <select v-model="selectedFloat" class="sort-select">
          <option value="all">Все состояния</option>
          <option value="FN">Factory New</option>
          <option value="MW">Minimal Wear</option>
          <option value="FT">Field-Tested</option>
          <option value="WW">Well-Worn</option>
          <option value="BS">Battle-Scarred</option>
        </select>

        <select v-model="selectedRarity" class="sort-select">
          <option value="all">Все редкости</option>
          <option value="consumer">Consumer</option>
          <option value="industrial">Industrial</option>
          <option value="mil-spec">Mil-Spec</option>
          <option value="restricted">Restricted</option>
          <option value="classified">Classified</option>
          <option value="covert">Covert</option>
          <option value="knife">Knife</option>
        </select>

        <select v-model="selectedType" class="sort-select">
          <option value="all">Все типы</option>
          <option value="gloves">Перчатки</option>
          <option value="knife">Нож</option>
          <option value="pistol">Пистолет</option>
          <option value="rifle">Винтовка</option>
          <option value="sniper">Снайперская винтовка</option>
          <option value="smg">Пистолет-пулемёт</option>
          <option value="shotgun">Дробовики</option>
          <option value="lmg">Пулемёт</option>
          <option value="sticker">Наклейки</option>
          <option value="other">Другое</option>
        </select>

        <select v-model="selectedModel" class="sort-select">
          <option value="all">Все модели</option>
          <option v-for="model in availableModels" :key="model" :value="model">
            {{ model }}
          </option>
        </select>
      </aside>

      <main class="cards-main">
        <div v-if="!filteredItems.length" class="empty">Ничего не найдено</div>
        <div class="cards-container">
          <Card
            v-for="item in filteredItems"
            :key="item.id"
            :item="item"
            @delete="openDeleteConfirm"
            @edit="handleEdit"
          />
        </div>
      </main>
    </div>

    <div v-if="!filteredItems.length" class="empty">Ничего не найдено</div>
    <ConfirmModal
      :is-open="showConfirm"
      :item-title="productToDelete?.title || ''"
      @confirm="confirmDelete"
      @cancel="cancelDelete"
    />

    <EditModal
      v-if="showEditModal"
      :product="productToEdit"
      @close="showEditModal = false"
      @updated="handleUpdate"
    />
  </div>
</template>

<style lang="scss" scoped>
.home {
  background: #0a0a0a;
  min-height: 100vh;
}

.homeBanner {
  background: linear-gradient(135deg, #1a1a1a 0%, #121212 100%);
  padding: 60px 20px 80px;
  overflow: hidden;
  border-bottom: 1px solid #252525;
}

.homeBanner_container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
}

.homeBanner_left {
  width: 100%;
  text-align: center;
}

.homeBanner_left-title {
  margin-bottom: 20px;
  color: #fff;
  font-size: 2.8rem;
  font-weight: 800;
  line-height: 1.05;
}

.homeBanner_left-title span {
  background: linear-gradient(90deg, #ff9900, #ff5500);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.homeBanner_left-desc,
.homeBanner_left-text {
  max-width: 520px;
  margin: 0 auto 20px;
  line-height: 1.5;
  font-size: 1.25rem;
}

.homeBanner_left-desc {
  color: #fff9ed;
}

.homeBanner_left-text {
  margin-bottom: 40px;
  background: linear-gradient(90deg, #ff9900, #ff0000);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.homeBanner_left-button {
  width: 100%;
  max-width: 320px;
  padding: 16px 40px;
  border: none;
  border-radius: 16px;
  cursor: pointer;

  color: #fff;
  font-size: 1.15rem;
  font-weight: 700;

  background: linear-gradient(135deg, #ff9900, #ff7d26);
  box-shadow: 0 10px 30px rgba(255, 153, 0, 0.3);

  transition: 0.3s ease;
}

.homeBanner_left-button:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 35px rgba(255, 153, 0, 0.4);
}

.homeBanner_right {
  width: 100%;
  display: flex;
  justify-content: center;
}

.slider {
  position: relative;
  width: 100%;
  max-width: 600px;
  overflow: hidden;
  border-radius: 24px;
}

.slider-track {
  display: flex;
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

.slide {
  min-width: 100%;
}

.banner-image {
  width: 100%;
  height: auto;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 30px 60px -10px rgba(0, 0, 0, 0.7);
}

.slider-btn {
  position: absolute;
  top: 50%;
  z-index: 3;

  width: 45px;
  height: 45px;

  border: 1px solid rgba(255, 140, 0, 0.4);
  border-radius: 14px;
  cursor: pointer;

  color: #fff;
  font-size: 22px;

  background: rgba(20, 20, 20, 0.6);
  backdrop-filter: blur(10px);

  transform: translateY(-50%) scale(0.9);
  opacity: 0;
  transition: 0.3s ease;
}

.slider:hover .slider-btn {
  opacity: 1;
  transform: translateY(-50%) scale(1);
}

.slider-btn:hover {
  background: linear-gradient(135deg, #ff9900, #ff5500);
  box-shadow: 0 0 20px rgba(255, 120, 0, 0.6);
}

.slider-btn.left {
  left: 12px;
}

.slider-btn.right {
  right: 12px;
}

.dots {
  position: absolute;
  bottom: 15px;
  z-index: 3;

  width: 100%;
  display: flex;
  justify-content: center;
  gap: 8px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  cursor: pointer;

  background: #777;
  transition: 0.3s ease;
}

.dot.active {
  background: #ff9900;
  box-shadow: 0 0 10px #ff9900;
}

.filters {
  max-width: 1500px;
  margin: 0 auto;
  padding: 30px 20px 0;

  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.search-input,
.sort-select {
  color: #fff;
  font-size: 15px;
  outline: none;
  transition: 0.3s ease;
}

.search-input {
  flex: 1;
  min-width: 260px;
  max-height: 50px;
  padding: 14px 18px;
  border: 1px solid #ff9900;
  border-radius: 16px;

  background: linear-gradient(145deg, #111, #0a0a0a);
}

.search-input:focus {
  border-color: #ffb300;
  box-shadow: 0 0 22px rgba(255, 153, 0, 0.35);
}

.sort-select {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;

  min-width: 230px;
  padding: 14px 46px 14px 18px;

  border: 1px solid #ff9900;
  border-radius: 18px;

  cursor: pointer;
  font-weight: 700;

  background: linear-gradient(180deg, #0f0f0f, #080808);
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' fill='orange' viewBox='0 0 24 24'><path d='M7 10l5 5 5-5'/></svg>");
  background-repeat: no-repeat;
  background-size: 15px;
  background-position: right 14px center;

  box-shadow: inset 0 0 0 1px rgba(255, 153, 0, 0.08);
}

.sort-select:hover {
  transform: translateY(-2px);
  border-color: #ffb300;
  box-shadow:
    0 0 0 1px rgba(255, 170, 0, 0.2),
    0 0 18px rgba(255, 153, 0, 0.18);
}

.sort-select:focus {
  border-color: #ffb300;
  box-shadow:
    0 0 0 2px rgba(255, 170, 0, 0.18),
    0 0 24px rgba(255, 153, 0, 0.28);
}

.sort-select option {
  background: #0b0b0b;
  color: #fff;
  font-weight: 600;
}

.sort-select option:checked {
  background: #ff9900;
  color: #000;
}

.cards-container {
  padding: 50px 20px;
  display: grid;
  gap: 20px;
  justify-content: center;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
}

.empty {
  padding: 50px 20px;
  text-align: center;
  color: #fff;
  font-size: 20px;
  opacity: 0.8;
}

.catalog {
  display: flex;
  gap: 20px;
  padding: 20px;
}

.filters-sidebar {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.cards-main {
  flex: 1;
}

.cards-container {
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
}

@media (min-width: 768px) {
  .homeBanner {
    padding: 80px 30px 100px;
  }

  .homeBanner_container {
    flex-direction: row;
    gap: 60px;
    align-items: center;
  }

  .homeBanner_left {
    flex: 1;
    text-align: left;
  }

  .homeBanner_left-title {
    font-size: 3.6rem;
  }

  .homeBanner_left-desc,
  .homeBanner_left-text {
    margin-left: 0;
  }

  .homeBanner_left-button {
    width: auto;
    max-width: none;
  }

  .homeBanner_right {
    flex: 1;
  }

  .cards-container {
    padding: 60px 30px;
    gap: 25px;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  }
}

@media (min-width: 1024px) {
  .homeBanner {
    padding: 100px 40px 120px;
  }

  .homeBanner_container {
    gap: 80px;
  }

  .homeBanner_left-title {
    font-size: 4.2rem;
  }

  .homeBanner_left-desc,
  .homeBanner_left-text {
    font-size: 1.35rem;
  }

  .cards-container {
    max-width: 1500px;
    margin: 0 auto;
    padding: 70px 40px;
    gap: 24px;
    grid-template-columns: repeat(auto-fit, minmax(230px, 230px));
  }
}

@media (max-width: 767px) {
  .homeBanner {
    padding: 35px 14px 45px;
  }

  .homeBanner_container {
    gap: 28px;
  }

  .homeBanner_left-title {
    font-size: 2rem;
    line-height: 1.1;
    margin-bottom: 14px;
  }

  .homeBanner_left-desc,
  .homeBanner_left-text {
    font-size: 1rem;
  }

  .homeBanner_left-text {
    margin-bottom: 24px;
    line-height: 1.4;
  }

  .homeBanner_left-button {
    width: 100%;
    height: 54px;
    padding: 0 20px;
    font-size: 1rem;
    border-radius: 14px;
  }

  .slider {
    border-radius: 18px;
  }

  .banner-image {
    height: 220px;
  }

  .slider-btn {
    opacity: 1;
    width: 38px;
    height: 38px;
    font-size: 18px;
  }

  .slider-btn.left {
    left: 8px;
  }

  .slider-btn.right {
    right: 8px;
  }

  .dots {
    bottom: 10px;
    gap: 6px;
  }

  .dot {
    width: 8px;
    height: 8px;
  }

  .filters {
    padding: 20px 14px 0;
    flex-direction: column;
    gap: 12px;
  }

  .search-input,
  .sort-select {
    width: 100%;
    min-width: 100%;
  }

  .cards-container {
    padding: 30px 14px;
    gap: 14px;
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 390px) {
  .cards-container {
    grid-template-columns: 1fr;
  }
}
</style>
