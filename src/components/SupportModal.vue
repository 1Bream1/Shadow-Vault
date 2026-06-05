<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="close">
    <div class="modal-content" @click.stop>
      <div class="modal-header">
        <h2>Написать в поддержку</h2>
        <button class="close-btn" @click="close">✕</button>
      </div>

      <form @submit.prevent="submitSupport" class="support-form">
        <input
          v-model="form.name"
          type="text"
          placeholder="Ваше имя"
          required
        />
        <textarea
          v-model="form.message"
          placeholder="Опишите вашу проблему или вопрос..."
          rows="6"
          required
        ></textarea>

        <div class="modal-actions">
          <button type="button" class="cancel-btn" @click="close">
            Отмена
          </button>
          <button type="submit" class="send-btn">Отправить сообщение</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  isOpen: Boolean,
});

const emit = defineEmits(["close", "submit"]);

const form = ref({
  name: "",
  message: "",
});

const close = () => {
  form.value = { name: "", message: "" };
  emit("close");
};

const submitSupport = () => {
  if (!form.value.name.trim() || !form.value.message.trim()) return;

  emit("submit", {
    ...form.value,
    date: new Date().toLocaleDateString("ru-RU"),
  });

  close();
};
</script>

<style scoped lang="scss">
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 4;

  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;

  background: rgba(0, 0, 0, 0.82);
  backdrop-filter: blur(8px);
}

.modal-content {
  width: 100%;
  max-width: 540px;
  padding: 28px;

  border-radius: 24px;
  border: 1px solid #242424;

  background:
    radial-gradient(
      circle at top right,
      rgba(255, 153, 0, 0.08),
      transparent 35%
    ),
    linear-gradient(180deg, #121212, #0b0b0b);

  color: #fff;

  box-shadow:
    0 20px 50px rgba(0, 0, 0, 0.45),
    0 0 0 1px rgba(255, 153, 0, 0.04);

  animation: modalShow 0.25s ease;
}

@keyframes modalShow {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
}

.modal-header h2 {
  margin: 0;
  font-size: 28px;
  font-weight: 800;
  color: #ff9900;
}

.close-btn {
  width: 42px;
  height: 42px;
  border: 1px solid #2b2b2b;
  border-radius: 12px;

  background: #151515;
  color: #999;

  font-size: 20px;
  cursor: pointer;
  transition: 0.25s;
}

.close-btn:hover {
  color: #ff9900;
  border-color: #ff9900;
  transform: rotate(90deg);
}

.support-form input,
.support-form textarea {
  width: 100%;
  border: 1px solid #2a2a2a;
  border-radius: 14px;
  outline: none;

  background: #151515;
  color: #fff;

  padding: 15px 18px;
  margin-bottom: 16px;
  font-size: 15px;
  transition: 0.25s;
}

.support-form input::placeholder,
.support-form textarea::placeholder {
  color: #666;
}

.support-form input:focus,
.support-form textarea:focus {
  border-color: #ff9900;
  box-shadow: 0 0 0 4px rgba(255, 153, 0, 0.08);
}

.support-form textarea {
  min-height: 140px;
  resize: vertical;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
}

.cancel-btn,
.send-btn {
  height: 48px;
  padding: 0 24px;
  border-radius: 14px;
  font-size: 15px;
  font-weight: 800;
  cursor: pointer;
  transition: 0.25s;
}

.cancel-btn {
  border: 1px solid #2c2c2c;
  background: #181818;
  color: #bbb;
}

.cancel-btn:hover {
  color: #fff;
  border-color: #555;
}

.send-btn {
  border: none;
  color: #000;
  background: linear-gradient(135deg, #ff9900, #ff6b00);
  box-shadow: 0 12px 24px rgba(255, 153, 0, 0.18);
}

.send-btn:hover {
  transform: translateY(-2px);
}

.send-btn:active,
.cancel-btn:active {
  transform: scale(0.98);
}

@media (max-width: 600px) {
  .modal-content {
    padding: 20px;
    border-radius: 18px;
  }

  .modal-header h2 {
    font-size: 22px;
  }

  .modal-actions {
    flex-direction: column;
  }

  .cancel-btn,
  .send-btn {
    width: 100%;
  }
}
</style>
