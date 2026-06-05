<script setup>
import { onMounted, ref } from "vue";
import { fetchItems, loading } from "@/composables/useItems";

import Header from "./components/layouts/Header.vue";
import Loader from "./components/layouts/Loader.vue";
import CreateModal from "./components/CreateModal.vue";
import Footer from "./components/layouts/Footer.vue";

const showModal = ref(false);

onMounted(() => {
  fetchItems();
});
</script>

<template>
  <div id="app">
    <CreateModal
      v-if="showModal"
      @close="showModal = false"
      @created="() => (showModal = false)"
    />

    <Header @open-modal="showModal = true" />

    <Loader :visible="loading" />

    <router-view />

    <Footer />
  </div>
</template>

<style lang="scss">
#app {
  width: 100vw;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-height: 100vh;
}

* {
  box-sizing: border-box;
}

html,
body,
p {
  margin: 0;
  padding: 0;
  overflow-x: clip;
  font-family:
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    Oxygen,
    Ubuntu,
    Cantarell,
    "Open Sans",
    "Helvetica Neue",
    sans-serif;
}
#app {
  width: 100vw;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

html::-webkit-scrollbar {
  width: 8px;
}

html::-webkit-scrollbar-track {
  background: #1a1a1a;
  border-left: 1px solid #252525;
}

html::-webkit-scrollbar-thumb {
  background: linear-gradient(#ff9900, #ff7d26);
  border-radius: 20px;
  transition: all 0.3s ease;
}

html::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(#ffb74d, #ff9500);
  box-shadow: 0 0 8px rgba(255, 153, 0, 0.5);
}

html {
  scrollbar-width: thin;
  scrollbar-color: #ff9900 #1a1a1a;
  overflow-y: overlay;
}
</style>