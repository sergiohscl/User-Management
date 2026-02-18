<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { z } from "zod";
import { toast } from "vue-sonner";
import { registerRequest } from "@/services/auth";
import BaseCard from "@/components/ui/BaseCard.vue";
import BaseCardHeader from "@/components/ui/BaseCardHeader.vue";
import BaseCardTitle from "@/components/ui/BaseCardTitle.vue";
import BaseCardContent from "@/components/ui/BaseCardContent.vue";
import BaseAvatar from "@/components/ui/BaseAvatar.vue";
import BaseLabel from "@/components/ui/BaseLabel.vue";
import BaseInput from "@/components/ui/BaseInput.vue";
import BaseButton from "@/components/ui/BaseButton.vue";

const MAX_AVATAR_MB = 2;
const MAX_AVATAR_BYTES = MAX_AVATAR_MB * 1024 * 1024;

const schema = z
  .object({
    username: z.string().min(3, "Informe um username (mín. 3 caracteres)"),
    email: z.string().email("Informe um e-mail válido"),
    password: z.string().min(8, "A senha deve ter no mínimo 8 caracteres"),
    password2: z.string().min(8, "Confirme a senha"),
    avatar: z.any().optional(),
  })
  .refine((data) => data.password === data.password2, {
    path: ["password2"],
    message: "As senhas não conferem",
  });

const isSubmitting = ref(false);
const avatarPreview = ref<string | null>(null);
const avatarFile = ref<File | null>(null);
const fileInputRef = ref<HTMLInputElement | null>(null);

const form = reactive({
  username: "",
  email: "",
  password: "",
  password2: "",
});

const errors = reactive<Record<string, string | undefined>>({});

const avatarFallback = computed(() => {
  const t = (form.username || "U").trim();
  return t.slice(0, 2).toUpperCase();
});

function validate() {
  Object.keys(errors).forEach((k) => (errors[k] = undefined));

  const parsed = schema.safeParse({ ...form, avatar: avatarFile.value ?? undefined });
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      errors[key] = issue.message;
    }
    return false;
  }
  return true;
}

function handleAvatarChange(e: Event) {
  const input = e.target as HTMLInputElement;
  const file = input.files?.[0];

  if (!file) {
    avatarFile.value = null;
    avatarPreview.value = null;
    return;
  }

  if (!file.type.startsWith("image/")) {
    toast.error("Selecione uma imagem (PNG/JPG).");
    input.value = "";
    return;
  }

  if (file.size > MAX_AVATAR_BYTES) {
    toast.error(`O avatar deve ter no máximo ${MAX_AVATAR_MB}MB.`);
    input.value = "";
    return;
  }

  avatarFile.value = file;

  if (avatarPreview.value) URL.revokeObjectURL(avatarPreview.value);
  avatarPreview.value = URL.createObjectURL(file);
}

async function onSubmit() {
  if (!validate()) return;

  try {
    isSubmitting.value = true;

    const fd = new FormData();
    fd.append("username", form.username.trim());
    fd.append("email", form.email.trim());
    fd.append("password", form.password);
    fd.append("password2", form.password2);

    if (avatarFile.value) fd.append("avatar", avatarFile.value);

    await registerRequest(fd);

    toast.success("Cadastro realizado com sucesso!");

    form.username = "";
    form.email = "";
    form.password = "";
    form.password2 = "";

    avatarFile.value = null;
    if (avatarPreview.value) URL.revokeObjectURL(avatarPreview.value);
    avatarPreview.value = null;

    if (fileInputRef.value) fileInputRef.value.value = "";
  } catch (err: any) {
    const detail =
      err?.response?.data?.detail ||
      err?.response?.data?.message ||
      "Não foi possível cadastrar. Tente novamente.";

    toast.error("Erro no cadastro", { description: String(detail)});
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<template>
  <div class="px-8 pt-6 flex justify-center items-start">
    <BaseCard class="w-full max-w-md text-slate-200">
      <BaseCardHeader>
        <BaseCardTitle class="text-center">Registrar Usuário</BaseCardTitle>
      </BaseCardHeader>

      <BaseCardContent>
        <form class="space-y-5" @submit.prevent="onSubmit">
          <div class="flex items-center gap-4">
            <BaseAvatar
              :src="avatarPreview || undefined"
              :fallback-text="avatarFallback"
              size="lg"
            />

            <div class="flex-1 space-y-1">
              <BaseLabel for-id="avatar" variant="default">Avatar (opcional)</BaseLabel>

              <input
                ref="fileInputRef"
                id="avatar"
                type="file"
                accept="image/*"
                class="w-full text-sm text-slate-200 file:bg-slate-500 file:text-white file:border-0 file:px-3 file:py-2 file:rounded-md cursor-pointer"
                :disabled="isSubmitting"
                @change="handleAvatarChange"
              />

              <p class="text-xs text-slate-500">
                PNG ou JPG, de preferência até {{ MAX_AVATAR_MB }}MB.
              </p>
            </div>
          </div>

          <div class="space-y-1">
            <BaseLabel for-id="username">Nome de usuário</BaseLabel>
            <BaseInput
              id="username"
              v-model="form.username"
              placeholder="seu_username"
              :disabled="isSubmitting"
            />
            <p v-if="errors.username" class="text-xs text-red-500">{{ errors.username }}</p>
          </div>

          <div class="space-y-1">
            <BaseLabel for-id="email">E-mail</BaseLabel>
            <BaseInput
              id="email"
              v-model="form.email"
              type="email"
              placeholder="seuemail@exemplo.com"
              :disabled="isSubmitting"
            />
            <p v-if="errors.email" class="text-xs text-red-500">{{ errors.email }}</p>
          </div>

          <div class="space-y-1">
            <BaseLabel for-id="password">Senha</BaseLabel>
            <BaseInput
              id="password"
              v-model="form.password"
              type="password"
              placeholder="Crie uma senha"
              :disabled="isSubmitting"
            />
            <p v-if="errors.password" class="text-xs text-red-500">{{ errors.password }}</p>
          </div>

          <div class="space-y-1">
            <BaseLabel for-id="password2">Confirme a senha</BaseLabel>
            <BaseInput
              id="password2"
              v-model="form.password2"
              type="password"
              placeholder="Repita a senha"
              :disabled="isSubmitting"
            />
            <p v-if="errors.password2" class="text-xs text-red-500">{{ errors.password2 }}</p>
          </div>

          <BaseButton type="submit" class="w-full" :disabled="isSubmitting">
            {{ isSubmitting ? "Cadastrando..." : "Cadastrar" }}
          </BaseButton>
        </form>
      </BaseCardContent>
    </BaseCard>
  </div>
</template>
