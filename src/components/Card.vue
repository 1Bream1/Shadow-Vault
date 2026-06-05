<template>
  <div class="card">
    <button
      class="delete-btn"
      @click.stop="$emit('delete', item.id)"
      title="Удалить товар"
    >
      ✕
    </button>

    <div class="card__shine"></div>
    <div class="card__glow"></div>

    <div class="card__content">
      <div :class="['card-condition', item.float]">
        {{ item.float }}
      </div>

      <div class="card__image">
        <img
          v-if="item.image"
          :src="item.image"
          alt=""
          @error="(e) => (e.target.style.display = 'none')"
        />
      </div>

      <div class="card__text">
        <p class="card__title">{{ item.title }}</p>
        <p class="card__description">{{ item.description }}</p>
      </div>

      <div :class="['card-condition', item.float]">
        {{ item.float }}
      </div>

      <div :class="['card-rarity', item.rarity]">
        {{ item.rarity }}
      </div>

      <div class="card__type" :class="item.type">
        {{ item.type }}
      </div>

      <div class="card__footer">
        <div class="card__price">{{ item.price }}$</div>

        <div class="card__actions">
          <button class="view-btn" @click.stop="openItem">Open</button>

          <button
            class="edit-btn"
            @click.stop="$emit('edit', item)"
            title="Редактировать товар"
          >
            <img
              src="/src/assets/icons/editing.svg"
              alt="edit"
              width="22"
              height="22"
            />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const props = defineProps({
  item: Object,
});

defineEmits(["delete", "edit"]);

const router = useRouter();

const openItem = () => {
  router.push(`/item/${props.item.id}`);
};
</script>

<style lang="scss" scoped>
.card {
  --card-bg: #181818;
  --card-accent: #ff9900;
  --card-text: #f5efe5;

  width: 100%;
  max-width: 230px;
  min-height: 300px;
  background: var(--card-bg);
  border-radius: 20px;
  position: relative;
  overflow: hidden;
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
  border: solid 3px #ff9900;
}

.delete-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 34px;
  height: 34px;
  background: rgba(239, 68, 68, 0.95);
  color: white;
  border: none;
  border-radius: 50%;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.delete-btn:hover {
  background: #ef4444;
  transform: scale(1.15) rotate(90deg);
}

.edit-btn {
  width: 30px;
  height: 30px;
  background: var(--card-accent);
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 153, 0, 0.4);
}

.edit-btn:hover {
  transform: scale(1.18) rotate(30deg);
  box-shadow: 0 6px 20px rgba(255, 153, 0, 0.5);
}

.edit-btn img {
  filter: brightness(0) invert(1);
  width: 22px;
  height: 22px;
}

.card__shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    120deg,
    rgba(255, 255, 255, 0) 40%,
    rgba(99, 71, 40, 0.3) 50%,
    rgba(255, 255, 255, 0) 60%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
}

.card__glow {
  position: absolute;
  inset: -10px;
  background: radial-gradient(
    circle at 50% 0%,
    rgba(255, 149, 0, 0.63) 0%,
    transparent 70%
  );
  opacity: 0;
  transition: opacity 0.5s ease;
}

.card__content {
  padding: 1.25em;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.75em;
  position: relative;
  z-index: 2;
}

.card-condition {
  position: absolute;
  top: 12px;
  left: 12px;
  color: rgb(255, 255, 255);
  background-color: #ffa827;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.85em;
  font-weight: 700;
  z-index: 3;
  opacity: 1;
  transform: scale(1);
}

.card__image {
  width: 100%;
  height: 150px;
  background: linear-gradient(45deg, #ffcb7c, #ff9900);
  border-radius: 12px;
  overflow: hidden;
}

.card__image img {
  width: 100%;
  height: 100%;
}

.card__text {
  flex: 1;
}

.card__title {
  color: var(--card-text);
  font-size: 1.1em;
  font-weight: 700;
  margin: 0 0 6px 0;
}

.card__type {
  width: 70px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.82em;
  font-weight: 700;
  color: #fff;
  background: #ce7b00;
}

.card__description {
  color: var(--card-text);
  font-size: 0.78em;
  opacity: 0.75;
  margin: 0;
  line-height: 1.3;
}

.card__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.card__price {
  color: var(--card-text);
  font-weight: 700;
  font-size: 1.15em;
}

.card:hover {
  transform: translateY(-10px);
  border-color: rgba(255, 153, 0, 0.8);
}

.card:hover .card__shine {
  opacity: 1;
  animation: shine 3s infinite;
}
.card:hover .card__glow {
  opacity: 1;
}
.card:hover .card__badge {
  transform: scale(1);
  opacity: 1;
}

@keyframes shine {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.card__actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.card:hover {
  box-shadow: 0 0 25px rgba(255, 153, 0, 0.25);
}

.card-rarity {
  position: absolute;
  top: 160px;
  right: 10px;
  color: #fff;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.82em;
  font-weight: 700;
  z-index: 3;
}

.card-rarity.consumer {
  background: #9ca3af;
}

.card-rarity.industrial {
  background: #6ee7ff;
}

.card-rarity.mil-spec {
  background: #3b82f6;
}

.card-rarity.restricted {
  background: #8b5cf6;
}

.card-rarity.classified {
  background: #ff4dd2;
}

.card-rarity.covert {
  background: #ef4444;
}

.card-rarity.knife {
  background: #f59e0b;
  color: #000;
}

.view-btn {
  height: 30px;
  padding: 0 10px;
  background: transparent;
  color: var(--card-accent);
  border: 1px solid var(--card-accent);
  border-radius: 999px;
  cursor: pointer;
  font-weight: 700;
}
.view-btn:hover {
  background: var(--card-accent);
  color: #000;
}
</style>
