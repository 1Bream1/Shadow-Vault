import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import BadRoute from "@/views/BadRoute.vue";
import TradeView from "@/views/TradeView.vue";
import InventoryView from "@/views/InventoryView.vue";
import FAQView from "@/views/FAQView.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: HomeView,
      props: true,
    },
    {
      path: "/market",
      component: HomeView,
      props: true,
    },

    {
      path: "/cart",
      component: () => import("@/views/CartView.vue"),
    },

    {
      path: "/:pathMatch(.*)*",
      component: BadRoute,
    },
    {
      path: "/trade",
      component: TradeView,
    },
    {
      path: "/faq",
      name: "FAQ",
      component: FAQView,
    },
    {
      path: "/inventory",
      name: "inventory",
      component: InventoryView,
    },
    {
      path: "/item/:id",
      name: "ItemDetail",
      component: () => import("@/views/ItemDetailView.vue"),
      props: true,
    },
  ],
});

export default router;
