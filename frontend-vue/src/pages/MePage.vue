<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { toast } from "vue-sonner";
import { meRequest } from "@/services/auth";
import BaseCard from "@/components/ui/BaseCard.vue";
import BaseCardHeader from "@/components/ui/BaseCardHeader.vue";
import BaseCardTitle from "@/components/ui/BaseCardTitle.vue";
import BaseCardContent from "@/components/ui/BaseCardContent.vue";
import BaseAvatar from "@/components/ui/BaseAvatar.vue";
import type { User } from "@/types/user";

const me = ref<User | null>(null);
const error = ref<string | null>(null);
const loading = ref(true);

const API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  "http://localhost:8000";

const avatarUrl = computed(() => {
  if (!me.value?.avatarUrl) return undefined;
  if (me.value.avatarUrl.startsWith("http")) return me.value.avatarUrl;

  const path = me.value.avatarUrl.startsWith("/") ? me.value.avatarUrl : `/${me.value.avatarUrl}`;
  return `${API_BASE}${path}`;
});

const avatarFallback = computed(() => {
  const name = (me.value?.username || "U").trim();
  return name.slice(0, 2).toUpperCase();
});

onMounted(async () => {
  try {
    const data = await meRequest();
    console.log("ME:", data);
    me.value = data;
  } catch {
    error.value = "Erro ao carregar seus dados.";
    toast.error("Erro ao carregar seu perfil.");
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="min-h-full px-8 pt-16 flex justify-center items-center">
    <BaseCard class="w-full max-w-xl">
      <BaseCardHeader>
        <BaseCardTitle class="text-center text-slate-200">
          Meu Perfil
        </BaseCardTitle>
      </BaseCardHeader>

      <BaseCardContent>
        <div class="flex items-center gap-10">
          <BaseAvatar
            :src="avatarUrl"
            :fallback-text="avatarFallback"
            size="xl"
          />

          <div class="grid gap-2 text-white">
            <p v-if="error" class="text-sm text-red-400">{{ error }}</p>

            <p v-if="loading" class="text-slate-400">Carregando...</p>

            <template v-else-if="me">
              <div><span class="font-semibold">ID:</span> {{ me.id }}</div>
              <div><span class="font-semibold">Nome:</span> {{ me.username }}</div>
              <div><span class="font-semibold">Email:</span> {{ me.email }}</div>
            </template>

            <p v-else class="text-sm text-slate-400">Sem dados.</p>
          </div>
        </div>
      </BaseCardContent>
    </BaseCard>
  </div>
</template>
