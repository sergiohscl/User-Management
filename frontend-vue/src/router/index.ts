// src/router/index.ts
import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import { useAuthStore } from "@/store/auth";
import { http } from "@/services/http";
import AppLayout from "@/layouts/AppLayout.vue";
import AuthLayout from "@/layouts/AuthLayout.vue";
import LoginPage from "@/pages/LoginPage.vue";
import MePage from "@/pages/MePage.vue";
import ListUsersPage from "@/pages/ListUsersPage.vue";
import RegisterPage from "@/pages/RegisterPage.vue";
import ForbiddenPage from "@/pages/ForbiddenPage.vue";

const routes: RouteRecordRaw[] = [
  { path: "/", redirect: "/me" },

  // Público: login
  {
    path: "",
    component: AuthLayout,
    children: [{ path: "/login", name: "login", component: LoginPage }],
  },

  // Privado: me, users, register
  {
    path: "",
    component: AppLayout,
    children: [
      { path: "/me", name: "me", component: MePage, meta: { requiresAuth: true } },

      {
        path: "/admin/users",
        name: "admin-users",
        component: ListUsersPage,
        meta: { requiresAuth: true, adminOnly: true },
      },

      {
        path: "/auth/register",
        name: "admin-register",
        component: RegisterPage,
        meta: { requiresAuth: true, adminOnly: true },
      },

      { path: "/forbidden", name: "forbidden", component: ForbiddenPage },
    ],
  },

  { path: "/:pathMatch(.*)*", redirect: "/me" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

let adminAllowedCache: boolean | null = null;

router.beforeEach(async (to) => {
  const auth = useAuthStore();
  const requiresAuth = Boolean(to.meta.requiresAuth);
  const adminOnly = Boolean(to.meta.adminOnly);

  if (requiresAuth && !auth.isAuthenticated) {
    return { name: "login" };
  }

  if (adminOnly) {
    if (adminAllowedCache === true) return true;
    if (adminAllowedCache === false) return { name: "forbidden" };

    try {
      await http.get("/admin/users/");
      adminAllowedCache = true;
      return true;
    } catch {
      adminAllowedCache = false;
      return { name: "forbidden" };
    }
  }

  return true;
});

router.afterEach(() => {
  const auth = useAuthStore();
  if (!auth.isAuthenticated) adminAllowedCache = null;
});

export default router;
