import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import Destinations from "../views/Destinations.vue";
import Booking from "../views/Booking.vue";
import Contact from "../views/Contact.vue";

const routes = [
  { path: "/", name: "Home", component: Home },
  { path: "/destinations", name: "Destinations", component: Destinations },
  { path: "/booking", name: "Booking", component: Booking },
  { path: "/contact", name: "Contact", component: Contact },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
