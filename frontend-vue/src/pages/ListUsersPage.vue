<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { toast } from "vue-sonner";
import { http } from "@/services/http";
import BaseCard from "@/components/ui/BaseCard.vue";
import BaseCardHeader from "@/components/ui/BaseCardHeader.vue";
import BaseCardTitle from "@/components/ui/BaseCardTitle.vue";
import BaseCardContent from "@/components/ui/BaseCardContent.vue";
import BaseButton from "@/components/ui/BaseButton.vue";
import BaseAvatar from "@/components/ui/BaseAvatar.vue";
import type { User } from "@/types/user";

type UsersApiResponse = User[] | { users: User[] } | { results: User[]; count?: number };

const users = ref<User[]>([]);
const count = ref(0);

const isLoading = ref(false);
const deletingId = ref<number | null>(null);

const page = ref(1);
const pageSize = 8;

const API_BASE = computed(() => {
  return (
    import.meta.env.VITE_API_BASE_URL ||
    import.meta.env.VITE_API_URL ||
    "http://localhost:8000"
  );
});

function getAvatarUrl(user: User) {
  const raw = (user as any).avatarUrl ?? (user as any).avatar ?? null;
  if (!raw) return null;
  if (typeof raw === "string" && raw.startsWith("http")) return raw;

  const path = typeof raw === "string" && raw.startsWith("/") ? raw : `/${raw}`;
  return `${API_BASE.value}${path}`;
}

function fallbackText(username: string) {
  const t = (username || "U").trim();
  return t.slice(0, 2).toUpperCase();
}

function normalizeUsers(data: UsersApiResponse): User[] {
  if (Array.isArray(data)) return data;
  if ("users" in data && Array.isArray(data.users)) return data.users;
  if ("results" in data && Array.isArray(data.results)) return data.results;
  return [];
}

async function loadUsers(pageNum = 1) {
  try {
    isLoading.value = true;

    const { data } = await http.get<UsersApiResponse>("/admin/users");

    const all = normalizeUsers(data);

    count.value = all.length;
    const offset = (pageNum - 1) * pageSize;
    users.value = all.slice(offset, offset + pageSize);
    page.value = pageNum;

  } catch (e: any) {
    users.value = [];
    count.value = 0;

    if (e?.response?.status === 403) {
      toast.error("Acesso negado", {
        description: "Apenas superusuário pode ver esta página.",
      });
    } else if (e?.response?.status === 401) {
      toast.error("Não autenticado", { description: "Faça login novamente." });
    } else {
      toast.error("Erro ao carregar usuários.");
    }
  } finally {
    isLoading.value = false;
  }
}

async function handleDelete(id: number) {
  const ok = window.confirm("Tem certeza que deseja remover este usuário?");
  if (!ok) return;

  try {
    deletingId.value = id;

    await http.delete(`/admin/users/${id}`);

    toast.success("Usuário removido com sucesso.");

    const willBeEmptyAfterDelete = users.value.length === 1 && page.value > 1;
    const nextPage = willBeEmptyAfterDelete ? page.value - 1 : page.value;

    await loadUsers(nextPage);
  } catch (e: any) {
    if (e?.response?.status === 403) toast.error("Acesso negado.");
    else if (e?.response?.status === 401) toast.error("Sessão expirada. Faça login novamente.");
    else toast.error("Não foi possível deletar.");
  } finally {
    deletingId.value = null;
  }
}

const totalPages = computed(() => Math.max(1, Math.ceil(count.value / pageSize)));

const canPrev = computed(() => page.value > 1);
const canNext = computed(() => page.value < totalPages.value);

onMounted(() => loadUsers(1));
</script>

<template>
  <main class="flex-1 px-4 py-6 md:px-8 md:py-8 max-w-5xl mx-auto w-full space-y-6">
    <header class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-white">Usuários</h1>
        <p class="text-sm text-slate-400">Lista de usuários cadastrados no sistema.</p>
      </div>
    </header>

    <BaseCard class="overflow-hidden">
      <BaseCardHeader>
        <BaseCardTitle class="text-slate-200">Lista</BaseCardTitle>
      </BaseCardHeader>

      <BaseCardContent class="p-0">
        <table class="w-full">
          <thead>
            <tr class="bg-slate-900/80">
              <th class="text-left p-3 text-slate-200 font-semibold w-18">Avatar</th>
              <th class="text-left p-3 text-slate-200 font-semibold">Nome</th>
              <th class="text-left p-3 text-slate-200 font-semibold">Email</th>
              <th class="text-center p-3 text-slate-200 font-semibold w-20">ID</th>
              <th class="text-right p-3 text-slate-200 font-semibold w-32">Ação</th>
            </tr>
          </thead>

          <tbody>
            <tr v-if="isLoading">
              <td colspan="5" class="text-center py-8 text-slate-400">
                Carregando usuários...
              </td>
            </tr>

            <tr v-else-if="users.length === 0">
              <td colspan="5" class="text-center py-8 text-slate-400">
                Nenhum usuário encontrado.
              </td>
            </tr>

            <tr v-else v-for="u in users" :key="u.id" class="border-t border-slate-800">
              <td class="p-3">
                <BaseAvatar :src="getAvatarUrl(u) || undefined" :fallback-text="fallbackText(u.username)" size="sm" />
              </td>

              <td class="p-3 text-slate-200 font-medium">{{ u.username }}</td>
              <td class="p-3 text-slate-200">{{ u.email }}</td>
              <td class="p-3 text-center text-slate-400">{{ u.id }}</td>

              <td class="p-3 text-right">
                <BaseButton variant="destructive" size="sm" :disabled="deletingId === u.id" class="h-8 px-3 text-xs"
                  @click="handleDelete(u.id)">
                  {{ deletingId === u.id ? "Removendo..." : "Remover" }}
                </BaseButton>
              </td>
            </tr>
          </tbody>
        </table>

        <div v-if="!isLoading && count > 0"
          class="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-800">
          <p class="text-sm text-slate-400">
            Total: <b class="text-slate-200">{{ count }}</b> • Página
            <b class="text-slate-200">{{ page }}</b> de
            <b class="text-slate-200">{{ totalPages }}</b>
          </p>

          <div class="flex gap-2">
            <BaseButton variant="outline" size="sm" :disabled="!canPrev" @click="loadUsers(page - 1)">
              Anterior
            </BaseButton>

            <BaseButton variant="outline" size="sm" :disabled="!canNext" @click="loadUsers(page + 1)">
              Próximo
            </BaseButton>
          </div>
        </div>
      </BaseCardContent>
    </BaseCard>
  </main>
</template>
