<script setup lang="ts">
import { useRouter } from "vue-router";
import logo from "@/assets/genciaUsuario.png";
import { useAuthStore } from "@/store/auth";

const router = useRouter();
const auth = useAuthStore();

function handleLogout(): void {
  auth.logout();
  router.replace({ name: "login" });
}
</script>

<template>
  <header class="w-full border-b border-white/10 bg-black/40 backdrop-blur text-white mt-12">
    <div class="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
      <div class="flex items-center gap-4">
        <RouterLink to="/me" class="flex items-center gap-2">
          <img :src="logo" alt="GerUsers" class="h-12 w-12" />
        </RouterLink>

        <nav class="flex gap-4 text-sm">
          <RouterLink to="/me" class="hover:underline">
            Perfil Usuário
          </RouterLink>

          <RouterLink to="/admin/users" class="hover:underline">
            Listar Usuários
          </RouterLink>

          <RouterLink to="/auth/register" class="hover:underline">
            Registrar Usuário
          </RouterLink>
        </nav>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="cursor-pointer rounded-md px-4 py-2 text-sm font-medium bg-white/10 hover:bg-white/15 border border-white/10"
          @click="handleLogout"
        >
          Sair
        </button>
      </div>
    </div>
  </header>
</template>
