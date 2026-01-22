import { createRouter, createWebHistory } from "vue-router";
import Home from "../views/Home.vue";
import CarLoanDetails from "../views/CarLoanDetails.vue";
import DefaultLayout from "../views/layouts/DefaultLayout.vue";
import Payments from "../views/Payments.vue";
import Settings from "../views/Settings.vue";

const routes = [
  {
    path: "/",
    component: DefaultLayout,
    children: [
      { path: "", name: "Home", component: Home },
      {
        path: "/car-loan-details",
        name: "Car Loan Details",
        component: CarLoanDetails,
      },
      {
        path: "/payments",
        name: "Payments",
        component: Payments,
      },
      {
        path: "/settings",
        name: "Settings",
        component: Settings,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
