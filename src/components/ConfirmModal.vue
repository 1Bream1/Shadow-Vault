<template>
  <div v-if="isOpen" class="confirm-overlay" @click.self="cancel">
    <div class="confirm-modal">
      <div class="confirm-header">
        <h3>Удалить товар?</h3>
      </div>

      <div class="confirm-body">
        <p>Ты действительно хочешь удалить этот товар?</p>
        <p class="item-name">"{{ itemTitle }}"</p>
      </div>

      <div class="confirm-footer">
        <button class="btn-cancel" @click="cancel">Отмена</button>
        <button class="btn-delete" @click="confirmDelete">Да, удалить</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, ref } from "vue";

const props = defineProps({
  isOpen: Boolean,
  itemTitle: {
    type: String,
    default: "этот товар",
  },
});

const emit = defineEmits(["confirm", "cancel"]);

const confirmDelete = () => emit("confirm");
const cancel = () => emit("cancel");
</script>

<style lang="scss" scoped>
.confirm-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 5;
}

.confirm-modal {
  background: #1a1a1a;
  border-radius: 20px;
  width: 100%;
  max-width: 380px;
  border: 2px solid #ff9900;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  animation: modalPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes modalPop {
  from {
    opacity: 0;
    transform: scale(0.85) translateY(30px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.confirm-header {
  padding: 24px 28px 16px;
  text-align: center;
  border-bottom: 1px solid #333;

  h3 {
    margin: 0;
    color: #ff9900;
    font-size: 22px;
    font-weight: 700;
  }
}

.confirm-body {
  padding: 24px 28px;
  text-align: center;
  color: #ddd;

  p {
    margin: 0 0 12px 0;
    font-size: 16px;
  }

  .item-name {
    color: #ff9900;
    font-weight: 600;
    font-size: 17px;
    margin-top: 8px;
  }
}

.confirm-footer {
  padding: 16px 28px 28px;
  display: flex;
  gap: 12px;
  justify-content: center;
}

.btn-cancel,
.btn-delete {
  padding: 14px 28px;
  border: none;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 140px;
}

.btn-cancel {
  background: #333;
  color: #fff;

  &:hover {
    background: #444;
  }
}

.btn-delete {
  background: #ef4444;
  color: white;

  &:hover {
    background: #dc2626;
    transform: translateY(-2px);
  }
}

@media (max-width: 600px) {
  .confirm-overlay {
    padding: 12px;
    align-items: center;
  }

  .confirm-modal {
    width: 100%;
    max-width: 100%;
    margin: 0;
    border-radius: 18px;
  }

  .confirm-header {
    padding: 18px 16px 14px;

    h3 {
      font-size: 20px;
      line-height: 1.2;
    }
  }

  .confirm-body {
    padding: 16px;

    p {
      font-size: 15px;
      line-height: 1.45;
      margin-bottom: 10px;
    }

    .item-name {
      font-size: 16px;
      word-break: break-word;
    }
  }

  .confirm-footer {
    padding: 12px 16px 16px;
    flex-direction: column;
    gap: 10px;
  }

  .btn-cancel,
  .btn-delete {
    width: 100%;
    min-width: 100%;
    height: 52px;
    font-size: 15px;
    border-radius: 14px;
  }
}
</style>
