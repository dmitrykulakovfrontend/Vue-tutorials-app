import { createWebHistory, createRouter } from "vue-router";

const routes = [
  {
    path: "/",
    alias: "/tutorials",
    name: "tutorials",
    component: () => import("./components/TutorialsList.vue"), // ./ because same level src/
  },
  {
    path: "/tutorials/:id",
    name: "TutorialItem",
    component: () => import("./components/TutorialItem.vue"),
  },
  {
    path: "/add",
    name: "add",
    component: () => import("./components/AddTutorial.vue"), // <-- match your file name
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
