<template>
  <div class="create-modal" @click.self="$emit('close')">
    <div class="modal">
      <div class="modal-header">
        <h2>Создать новый продукт</h2>
        <button class="close-btn" @click="$emit('close')" title="Закрыть">
          ✕
        </button>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="form-grid">
          <div class="modal-box">
            <label for="name">Название продукта</label>
            <input
              type="text"
              id="name"
              v-model="form.name"
              placeholder="Например: Karambit"
              required
              minlength="3"
            />
          </div>

          <div class="modal-box">
            <label for="price">Цена</label>
            <div class="price-input">
              <input
                type="number"
                id="price"
                v-model="form.price"
                placeholder="299"
                required
              />
              <span class="currency">$</span>
            </div>
          </div>
          <div class="modal-box">
            <label for="condition">Состояние</label>
            <select v-model="form.condition">
              <option value="FN">FN (Factory New)</option>
              <option value="MW">MW (Minimal Wear)</option>
              <option value="FT">FT (Field-Tested)</option>
              <option value="WW">WW (Well-Worn)</option>
              <option value="BS">BS (Battle-Scarred)</option>
            </select>
          </div>
          <div class="modal-box">
            <label for="rarity">Редкость</label>
            <select v-model="form.rarity">
              <option value="consumer">Consumer Grade</option>
              <option value="industrial">Industrial Grade</option>
              <option value="mil-spec">Mil-Spec</option>
              <option value="restricted">Restricted</option>
              <option value="classified">Classified</option>
              <option value="covert">Covert</option>
              <option value="knife">Knife / Rare Special</option>
            </select>
          </div>
          <div class="modal-box">
            <label for="type">Тип оружия</label>
            <select v-model="form.type" id="type">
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
            <label for="model">Модель</label>
            <select v-model="form.model" id="model">
              <option
                v-for="model in availableModels"
                :key="model"
                :value="model"
              >
                {{ model }}
              </option>
            </select>
          </div>
          <div class="modal__image">
            <label for="file"> Загрузите фото </label>
            <input
              type="text"
              id="file"
              v-model="form.file"
              placeholder="Ссылка на изображение"
              class="modal__image-input"
            />
          </div>

          <div class="modal__image">
            <label for="inspectLink"> Ссылка на страницу Steam </label>
            <input
              type="text"
              id="inspectLink"
              v-model="form.inspectLink"
              placeholder="steam://rungame/730/..."
              class="modal__image-input"
            />
          </div>

          <div class="modal-box full-width">
            <label for="desc">Описание продукта</label>
            <textarea
              id="desc"
              v-model="form.description"
              placeholder="Расскажите подробнее о вашем продукте..."
              rows="5"
            ></textarea>
          </div>
        </div>

        <button type="submit" class="submit-btn">Опубликовать продукт</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, watch } from "vue";
import { createItem } from "@/composables/useItems";

const emit = defineEmits(["close", "created"]);

const form = reactive({
  name: "",
  price: null,
  file: "",
  inspectLink: "",
  description: "",
  condition: "BS",
  rarity: "consumer",
  type: "knife",
  model: "navaja",
});

const handleSubmit = async () => {
  try {
    const newProduct = {
      title: form.name,
      price: Number(form.price),
      description: form.description || "",
      image: form.file || "",
      inspectLink: form.inspectLink || "",
      float: form.condition,
      rarity: form.rarity,
      type: form.type,
      model: form.model,
    };

    const createdProduct = await createItem(newProduct);
    emit("created", createdProduct);
    emit("close");

    Object.assign(form, {
      name: "",
      price: null,
      description: "",
      file: "",
      inspectLink: "",
      condition: "BS",
      rarity: "consumer",
    });
  } catch (error) {
    alert("Не удалось создать продукт");
  }
};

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
</script>

<style lang="scss" scoped>
.create-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.623);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 7;
  backdrop-filter: blur(10px);
}

.modal {
  background: #121212;
  width: 100%;
  max-width: 560px;
  border-radius: 24px;
  box-shadow: 0 30px 60px -15px rgb(255, 122, 33);
  overflow: hidden;
  border: 1px solid #2a2a2a;
  animation: modalPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

@keyframes modalPop {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(40px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-header {
  padding: 24px 32px;
  border-bottom: 1px solid #252525;
  display: flex;
  justify-content: space-between;
  align-items: center;

  h2 {
    margin: 0;
    font-size: 26px;
    font-weight: 700;
    color: #ffffff;
  }

  .close-btn {
    width: 42px;
    height: 42px;
    border: none;
    background: #1f1f1f;
    color: #ff9900;
    border-radius: 50%;
    font-size: 22px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      background: #ff9900;
      color: #121212;
      transform: rotate(90deg) scale(1.1);
    }

    &:active {
      transform: scale(0.9);
    }
  }
}

.form-grid {
  padding: 32px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.modal-box {
  display: flex;
  flex-direction: column;
  gap: 9px;

  label {
    font-weight: 600;
    color: #ff9900;
    font-size: 15px;
  }

  input,
  textarea {
    background: #1a1a1a;
    border: 2px solid #333;
    color: #fff;
    padding: 14px 16px;
    border-radius: 14px;
    font-size: 16px;
    transition: all 0.3s ease;

    &:focus {
      outline: none;
      border-color: #ff9900;
      box-shadow: 0 0 0 4px rgba(249, 115, 22, 0.15);
    }

    &::placeholder {
      color: #666;
    }
  }

  textarea {
    resize: vertical;
    min-height: 130px;
  }
  select {
    background: #1a1a1a;
    border: 2px solid #333;
    color: #fff;
    padding: 14px 16px;
    border-radius: 14px;
    font-size: 16px;
    transition: all 0.3s ease;
    cursor: pointer;

    &:focus {
      outline: none;
      border-color: #ff9900;
      box-shadow: 0 0 0 4px rgba(249, 115, 22, 0.15);
    }
  }
}

.price-input {
  position: relative;

  input {
    width: 100%;
  }

  .currency {
    position: absolute;
    right: 18px;
    top: 50%;
    transform: translateY(-50%);
    color: #ff9900;
    font-weight: 700;
    font-size: 18px;
  }
}

.full-width {
  grid-column: 1 / -1;
}

.modal__image {
  grid-column: 1 / -1;
  margin-top: 4px;

  label {
    display: block;
    font-weight: 600;
    color: #ff9900;
    font-size: 15px;
    margin-bottom: 10px;
  }

  .modal__image-input {
    width: 100%;
    background: #1a1a1a;
    border: 2px solid #333;
    color: #ffffff;
    padding: 16px 20px 16px 54px;
    border-radius: 16px;
    font-size: 16px;
    transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);

    &::placeholder {
      color: #777;
    }

    &:focus {
      outline: none;
      border-color: #ff9900;
      box-shadow: 0 0 0 5px rgba(255, 153, 0, 0.2);
      background: #202020;
    }

    &::before {
      content: "🔗";
      position: absolute;
      left: 20px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 21px;
      color: #ff9900;
      pointer-events: none;
      z-index: 2;
    }
  }
}

.modal__image {
  position: relative;
}

.submit-btn {
  width: 89%;
  margin: 0 32px 32px;
  height: 62px;
  background: linear-gradient(135deg, #ff7d26, #ffa724);
  color: white;
  border: none;
  border-radius: 16px;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.4s ease;
  box-shadow: 0 8px 25px rgba(249, 115, 22, 0.4);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 30px rgba(249, 115, 22, 0.5);
  }
}

.condition-FN {
  color: #00ff9c;
}

.condition-MW {
  color: #00c8ff;
}

.condition-FT {
  color: #ffd000;
}

.condition-WW {
  color: #ff8c00;
}

.condition-BS {
  color: #ff3b3b;
}

@media (max-width: 620px) {
  .create-modal {
    padding: 14px;
    align-items: flex-start;
    overflow-y: auto;
  }

  .modal {
    width: 100%;
    max-width: 100%;
    margin-top: 25px;
    border-radius: 18px;
  }

  .modal-header {
    padding: 18px 20px;

    h2 {
      font-size: 20px;
      line-height: 1.3;
    }

    .close-btn {
      width: 36px;
      height: 36px;
      font-size: 18px;
    }
  }

  .form-grid {
    grid-template-columns: 1fr;
    gap: 14px;
    padding: 20px;
  }

  .modal-box {
    label {
      font-size: 14px;
    }

    input,
    textarea,
    select {
      padding: 12px 14px;
      font-size: 15px;
      border-radius: 12px;
    }

    textarea {
      min-height: 110px;
    }
  }

  .modal__image .modal__image-input {
    padding: 12px 14px;
    font-size: 15px;
  }

  .submit-btn {
    width: calc(100% - 40px);
    margin: 0 20px 20px;
    height: 54px;
    font-size: 16px;
    border-radius: 14px;
  }
}
</style>
