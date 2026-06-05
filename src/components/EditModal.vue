<template>
  <div class="create-modal" @click.self="$emit('close')">
    <div class="modal">
      <div class="modal-header">
        <h2>Редактировать товар</h2>
        <button class="close-btn" @click="$emit('close')" title="Закрыть">
          ✕
        </button>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="form-grid">
          <div class="modal-box">
            <label>Название продукта</label>
            <input type="text" v-model="form.title" required minlength="3" />
          </div>

          <div class="modal-box">
            <label>Цена</label>
            <div class="price-input">
              <input type="number" v-model="form.price" required />
              <span class="currency">$</span>
            </div>
          </div>

          <div class="modal-box">
            <label>Состояние</label>
            <select v-model="form.condition">
              <option value="FN">FN (Factory New)</option>
              <option value="MW">MW (Minimal Wear)</option>
              <option value="FT">FT (Field-Tested)</option>
              <option value="WW">WW (Well-Worn)</option>
              <option value="BS">BS (Battle-Scarred)</option>
            </select>
          </div>

          <div class="modal-box">
            <label>Редкость</label>
            <select v-model="form.rarity">
              <option value="consumer">Consumer</option>
              <option value="industrial">Industrial</option>
              <option value="mil-spec">Mil-Spec</option>
              <option value="restricted">Restricted</option>
              <option value="classified">Classified</option>
              <option value="covert">Covert</option>
              <option value="knife">Knife</option>
            </select>
          </div>

          <div class="modal-box">
            <label>Тип оружия</label>
            <select v-model="form.type">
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
          </div>

          <div class="modal-box">
            <label>Модель</label>
            <select v-model="form.model">
              <option v-for="m in availableModels" :key="m" :value="m">
                {{ m }}
              </option>
            </select>
          </div>

          <div class="modal__image">
            <label>Ссылка на изображение</label>
            <input
              type="text"
              v-model="form.image"
              class="modal__image-input"
            />
          </div>

          <div class="modal__image">
            <label>Ссылка для осмотра в игре</label>
            <input
              type="text"
              v-model="form.inspectLink"
              placeholder="steam://rungame/730/..."
              class="modal__image-input"
            />
          </div>

          <div class="modal-box full-width">
            <label>Описание</label>
            <textarea v-model="form.description" rows="5"></textarea>
          </div>
        </div>

        <button type="submit" class="submit-btn">Сохранить изменения</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch, computed } from "vue";

const props = defineProps({
  product: Object,
});

const emit = defineEmits(["close", "updated"]);

const form = reactive({
  title: "",
  price: null,
  image: "",
  inspectLink: "",
  description: "",
  condition: "BS",
  rarity: "consumer",
  type: "knife",
  model: "navaja",
});

watch(
  () => props.product,
  (p) => {
    if (p) {
      form.title = p.title || "";
      form.price = p.price || null;
      form.image = p.image || "";
      form.inspectLink = p.inspectLink || "";
      form.description = p.description || "";
      form.condition = p.float || "FN";
      form.rarity = p.rarity || "consumer";
      form.type = p.type || "knife";
      form.model = p.model || availableModels.value[0];
    }
  },
  { immediate: true },
);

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

const availableModels = computed(() => modelsByType[form.type] || []);

watch(
  () => form.type,
  () => {
    form.model = availableModels.value[0] || "";
  },
);

const handleSubmit = () => {
  const updatedProduct = {
    ...props.product,
    title: form.title,
    price: Number(form.price),
    image: form.image,
    inspectLink: form.inspectLink || "",
    description: form.description,
    float: form.condition,
    rarity: form.rarity,
    type: form.type,
    model: form.model,
  };

  emit("updated", updatedProduct);
  emit("close");
};
</script>

<style lang="scss" scoped>
.create-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  justify-content: center;
  align-items: center;
  backdrop-filter: blur(10px);
  z-index: 6;
  color: #ff9900;
}

.modal {
  background: #121212;
  width: 100%;
  max-width: 560px;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid #2a2a2a;
  box-shadow: 0 30px 60px -15px rgb(255, 122, 33);
}

.modal-header {
  padding: 24px 32px;
  display: flex;
  justify-content: space-between;
}

.close-btn {
  background: #1f1f1f;
  color: #ff9900;
  border-radius: 50%;
  width: 40px;
  height: 40px;
}

.form-grid {
  padding: 32px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  align-items: start;
}

.modal-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.modal-box input,
.modal-box textarea,
select {
  background: #1a1a1a;
  border: 2px solid #333;
  color: #fff;
  padding: 14px;
  border-radius: 14px;
}

.modal-box select {
  width: 100%;
  appearance: none;

  background: #1a1a1a;
  border: 2px solid #333;
  color: #fff;

  padding: 14px 40px 14px 16px;
  border-radius: 14px;
  font-size: 16px;

  cursor: pointer;
  transition: 0.3s;

  background-image: url("data:image/svg+xml;utf8,<svg fill='%23ff9900' height='20' viewBox='0 0 20 20' width='20'><path d='M5 7l5 5 5-5'/></svg>");
  background-repeat: no-repeat;
  background-position: right 12px center;
}

.modal__image {
  grid-column: 1 / -1;

  input {
    width: 100%;
  }
}

.modal__image-input {
  width: 100%;
  background: linear-gradient(145deg, #1a1a1a, #202020);
  border: 2px solid #333;
  color: #fff;

  padding: 14px 16px 14px 48px;
  border-radius: 14px;
  font-size: 15px;

  transition: all 0.3s ease;
  position: relative;

  &::placeholder {
    color: #777;
  }

  &:focus {
    outline: none;
    border-color: #ff9900;
    box-shadow: 0 0 0 4px rgba(255, 153, 0, 0.2);
    background: #202020;
  }

  &:hover {
    border-color: #555;
  }
}

.full-width {
  grid-column: 1 / -1;
}

.submit-btn {
  width: 90%;
  margin: 0 auto 32px;
  display: block;
  height: 62px;
  background: linear-gradient(135deg, #ff7d26, #ffa724);
  color: white;
  border: none;
  border-radius: 16px;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
}

@media (max-width: 768px) {
  .create-modal {
    padding: 14px;
    align-items: flex-start;
    overflow-y: auto;
  }

  .modal {
    max-width: 100%;
    margin-top: 20px;
    border-radius: 20px;
  }

  .modal-header {
    padding: 18px 18px 12px;
    align-items: center;
  }

  .modal-header h2 {
    font-size: 20px;
    line-height: 1.2;
  }

  .close-btn {
    width: 36px;
    height: 36px;
    font-size: 18px;
  }

  .form-grid {
    padding: 18px;
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .modal__image,
  .full-width {
    grid-column: auto;
  }

  .modal-box input,
  .modal-box textarea,
  .modal-box select,
  .modal__image-input {
    width: 100%;
    font-size: 16px;
    padding: 14px;
  }

  .price-input {
    width: 100%;
  }

  .submit-btn {
    width: calc(100% - 36px);
    margin: 0 18px 18px;
    height: 56px;
    font-size: 16px;
  }
}

@media (max-width: 480px) {
  .create-modal {
    padding: 10px;
  }

  .modal {
    margin-top: 10px;
    border-radius: 18px;
  }

  .modal-header {
    padding: 16px 16px 10px;
  }

  .modal-header h2 {
    font-size: 18px;
  }

  .form-grid {
    padding: 16px;
    gap: 12px;
  }

  .modal-box label,
  .modal__image label {
    font-size: 14px;
  }

  .modal-box input,
  .modal-box textarea,
  .modal-box select,
  .modal__image-input {
    font-size: 15px;
    border-radius: 12px;
  }

  .submit-btn {
    width: calc(100% - 32px);
    margin: 0 16px 16px;
    height: 52px;
    font-size: 15px;
    border-radius: 14px;
  }
}
</style>