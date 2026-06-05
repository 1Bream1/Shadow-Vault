<template>
  <div class="faq-page">
    <div class="faq-container">
      <h1 class="faq-title">Часто задаваемые вопросы</h1>

      <div class="faq-list">
        <div v-for="(item, index) in faqs" :key="index" class="faq-item">
          <div class="faq-question" @click="toggleFaq(index)">
            <span>{{ item.question }}</span>
            <span class="faq-icon">{{
              activeIndex === index ? "−" : "+"
            }}</span>
          </div>

          <transition name="slide">
            <div v-if="activeIndex === index" class="faq-answer">
              <p>{{ item.answer }}</p>
            </div>
          </transition>
        </div>
        <div class="direct-support">
          <button @click="showSupportModal = true" class="support-btn">
            Написать в поддержку напрямую
          </button>
        </div>
      </div>

      <SupportModal
        :is-open="showSupportModal"
        @close="showSupportModal = false"
        @submit="handleSupportSubmit"
      />
    </div>

    <div class="comments-section">
      <h2>Оставьте свой вопрос или комментарий</h2>

      <form @submit.prevent="submitComment" class="comment-form">
        <input
          v-model="newComment.name"
          type="text"
          placeholder="Ваше имя"
          required
        />
        <textarea
          v-model="newComment.text"
          placeholder="Ваш вопрос или комментарий..."
          rows="5"
          required
        ></textarea>
        <div class="comments-btn">
          <button type="submit" class="submit-btn">
            Отправить комментарий
          </button>
        </div>
      </form>

      <div class="comments-list">
        <h3>Комментарии ({{ visibleComments.length }})</h3>

        <div v-for="(comment, i) in visibleComments" :key="i" class="comment">
          <div class="comment-header">
            <strong>{{ comment.name }}</strong>
            <small>{{ comment.date }}</small>
          </div>

          <p class="comment-text">{{ comment.text }}</p>
        </div>

        <p v-if="visibleComments.length === 0" class="no-comments">
          Пока нет комментариев. Будьте первым!
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import SupportModal from "@/components/SupportModal.vue";

const showSupportModal = ref(false);
const activeIndex = ref(null);

const faqs = ref([
  {
    question: "Как купить товар на Shadow Vault?",
    answer:
      "Выберите товар в разделе Market, добавьте его в корзину (Buy) и оформите заказ в корзине.",
  },
  {
    question: "Сколько времени занимает доставка товара?",
    answer:
      "После успешного подтверждения оплаты товар автоматически появляется в разделе Inventory в течение 1–30 минут.",
  },
  {
    question: "Можно ли вернуть или обменять товар?",
    answer:
      "Возврат цифровых товаров после получения доступа невозможен. Однако вы можете продать или обменять приобретённые скины через раздел Trade.",
  },
  {
    question: "Что делать, если товар не пришёл после оплаты?",
    answer:
      "Если товар не появился в Inventory в течение 1 часа после оплаты — напишите в поддержку.",
  },
  {
    question: "Как связаться с поддержкой?",
    answer: "Нажмите кнопку «Написать в поддержку напрямую» ниже.",
  },
]);

const comments = ref([]);
const newComment = ref({ name: "", text: "" });

onMounted(() => {
  const savedComments = localStorage.getItem("faqComments");

  if (savedComments) {
    comments.value = JSON.parse(savedComments).map((item) => ({
      ...item,
      support: item.support || false,
    }));
  }
});

const saveComments = () => {
  localStorage.setItem("faqComments", JSON.stringify(comments.value));
};

const visibleComments = computed(() =>
  comments.value.filter((item) => !item.support),
);

const toggleFaq = (index) => {
  activeIndex.value = activeIndex.value === index ? null : index;
};

const submitComment = () => {
  if (!newComment.value.name.trim() || !newComment.value.text.trim()) return;

  comments.value.unshift({
    name: newComment.value.name.trim(),
    text: newComment.value.text.trim(),
    date: new Date().toLocaleDateString("ru-RU"),
    support: false,
  });

  saveComments();
  newComment.value = { name: "", text: "" };

  alert("Ваш комментарий успешно отправлен!");
};

const handleSupportSubmit = (supportData) => {
  alert(
    `Сообщение в поддержку отправлено!\n\nИмя: ${supportData.name}\n\nСообщение: ${supportData.message}`,
  );

  comments.value.unshift({
    name: supportData.name,
    text: supportData.message,
    date: supportData.date || new Date().toLocaleDateString("ru-RU"),
    support: true,
  });

  saveComments();
};
</script>

<style scoped lang="scss">
.faq-page {
  min-height: 100vh;
  color: #fff;
  background:
    radial-gradient(
      circle at top left,
      rgba(255, 153, 0, 0.06),
      transparent 25%
    ),
    radial-gradient(
      circle at bottom right,
      rgba(255, 153, 0, 0.05),
      transparent 30%
    ),
    #0a0a0a;
}

.faq-container {
  max-width: 960px;
  margin: 0 auto;
  padding: 55px 20px 70px;
}

.faq-title {
  text-align: center;
  font-size: 42px;
  font-weight: 900;
  margin-bottom: 45px;
  color: #ff9900;
  letter-spacing: 1px;
  text-shadow: 0 0 20px rgba(255, 153, 0, 0.14);
}

.faq-list {
  margin-bottom: 55px;
}

.faq-item {
  margin-bottom: 14px;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid #202020;
  background: linear-gradient(180deg, #111, #0d0d0d);
  transition: 0.25s;
}

.faq-item:hover {
  border-color: #2e2e2e;
}

.faq-question {
  padding: 22px 24px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
  font-size: 18px;
  font-weight: 700;
  transition: 0.25s;
}

.faq-question:hover {
  background: #141414;
}

.faq-icon {
  min-width: 34px;
  height: 34px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: #1a1a1a;
  color: #ff9900;
  font-size: 24px;
  font-weight: 900;
}

.faq-answer {
  padding: 0 24px 22px;
  border-top: 1px solid #1c1c1c;
  color: #bdbdbd;
  line-height: 1.7;
  font-size: 15px;
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.35s ease;
  overflow: hidden;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  max-height: 0;
}

.slide-enter-to,
.slide-leave-from {
  opacity: 1;
  max-height: 220px;
}

.direct-support {
  text-align: center;
  margin-top: 34px;
}

.support-btn {
  height: 56px;
  padding: 0 34px;
  border: none;
  border-radius: 16px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 800;
  color: #000;
  background: linear-gradient(135deg, #ff9900, #ff6b00);
  box-shadow: 0 14px 26px rgba(255, 153, 0, 0.18);
  transition: 0.25s;
}

.support-btn:hover {
  transform: translateY(-3px);
}

.comments-section {
  max-width: 960px;
  margin: 0 auto 80px;
  padding: 30px;
  border-radius: 24px;
  background: linear-gradient(180deg, #111, #0c0c0c);
  border: 1px solid #1f1f1f;
}

.comments-section h2 {
  font-size: 30px;
  margin-bottom: 26px;
  color: #ff9900;
}

.comment-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 40px;
}

.comment-form input,
.comment-form textarea {
  width: 100%;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid #252525;
  background: #151515;
  color: white;
  outline: none;
  font-size: 15px;
  transition: 0.25s;
}

.comment-form input:focus,
.comment-form textarea:focus {
  border-color: #ff9900;
  box-shadow: 0 0 0 4px rgba(255, 153, 0, 0.08);
}

.comment-form textarea {
  resize: vertical;
  min-height: 140px;
}

.submit-btn {
  width: fit-content;
  min-width: 230px;
  height: 52px;
  padding: 0 24px;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  font-size: 15px;
  font-weight: 800;
  color: #000;
  background: linear-gradient(135deg, #ff9900, #ff6b00);
  box-shadow: 0 12px 24px rgba(255, 153, 0, 0.18);
  transition: 0.25s;
}

.comments-btn {
  text-align: center;
}

.submit-btn:hover {
  transform: translateY(-2px);
}

.comments-list h3 {
  margin-bottom: 22px;
  color: #fff;
  font-size: 22px;
}

.comment {
  padding: 20px;
  border-radius: 18px;
  margin-bottom: 16px;
  background: #151515;
  border-left: 4px solid #ff9900;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
}

.comment-header strong {
  color: #fff;
}

.comment-header small {
  color: #777;
}

.comment-text {
  color: #cfcfcf;
  line-height: 1.7;
}

.no-comments {
  text-align: center;
  color: #666;
  padding: 20px 0;
}

@media (max-width: 768px) {
  .faq-container {
    padding: 30px 14px 50px;
  }

  .faq-title {
    font-size: 28px;
    margin-bottom: 28px;
  }

  .faq-question {
    padding: 18px;
    font-size: 15px;
  }

  .faq-answer {
    padding: 0 18px 18px;
    font-size: 14px;
  }

  .comments-section {
    margin: 0 14px 50px;
    padding: 18px;
    border-radius: 18px;
  }

  .comments-section h2 {
    font-size: 22px;
  }

  .submit-btn,
  .support-btn {
    width: 100%;
  }

  .comment-header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
