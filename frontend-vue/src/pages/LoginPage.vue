<script setup lang="ts">
import { reactive, ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { z } from "zod";
import { toast } from "vue-sonner";
import { loginRequest, googleLoginRequest } from "@/services/auth";
import { useAuthStore } from "@/store/auth";
import BaseCard from "@/components/ui/BaseCard.vue";
import BaseCardHeader from "@/components/ui/BaseCardHeader.vue";
import BaseCardTitle from "@/components/ui/BaseCardTitle.vue";
import BaseCardContent from "@/components/ui/BaseCardContent.vue";
import BaseLabel from "@/components/ui/BaseLabel.vue";
import BaseInput from "@/components/ui/BaseInput.vue";
import BaseButton from "@/components/ui/BaseButton.vue";

const router = useRouter();
const route = useRoute();
const auth = useAuthStore();

const isSubmitting = ref(false);

const schema = z.object({
  email: z.string().email("Informe um e-mail válido"),
  password: z.string().min(3, "Senha obrigatória"),
});

const form = reactive({
  email: "",
  password: "",
});

const errors = reactive<{ email?: string; password?: string }>({});

function validate() {
  errors.email = undefined;
  errors.password = undefined;

  const parsed = schema.safeParse(form);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as "email" | "password";
      errors[key] = issue.message;
    }
    return false;
  }
  return true;
}

async function onSubmit() {
  if (!validate()) return;

  try {
    isSubmitting.value = true;

    const data = await loginRequest({
      email: form.email,
      password: form.password,
    });

    auth.setAuth({ tokens: data.tokens, user: data.user });

    toast.success("Login realizado com sucesso!");

    const redirect = (route.query.redirect as string) || "/me";
    router.push(redirect);
  } catch {
    toast.error("Falha no login. Verifique e-mail e senha.");
  } finally {
    isSubmitting.value = false;
  }
}

/* ===================== GOOGLE LOGIN ===================== */

const googleBtnEl = ref<HTMLDivElement | null>(null);

function handleGoogleSuccess(credential?: string) {
  if (!credential) {
    toast.error("Falha no login com Google.");
    return;
  }

  googleLoginRequest({ token: credential })
    .then((data) => {
      auth.setAuth({ tokens: data.tokens, user: data.user });

      toast.success("Login com Google realizado com sucesso!");
      const redirect = (route.query.redirect as string) || "/me";
      router.push(redirect);
    })
    .catch((e: any) => {
      const detail =
        e?.response?.data?.detail ||
        "Não foi possível autenticar com Google.";
      toast.error(String(detail));
    });
}

onMounted(() => {
  // @ts-expect-error google injected globally
  const googleObj = window.google;

  if (!googleObj?.accounts?.id || !googleBtnEl.value) return;

  googleObj.accounts.id.initialize({
    client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
    callback: (res: any) => handleGoogleSuccess(res.credential),
  });

  googleObj.accounts.id.renderButton(googleBtnEl.value, {
    theme: "outline",
    size: "large",
    text: "signin_with",
    shape: "rectangular",
  });
});
</script>

<template>
  <div class="min-h-screen px-8 pt-38 flex justify-center items-start">
    <BaseCard class="w-full max-w-md text-slate-200">
      <BaseCardHeader>
        <BaseCardTitle>Login</BaseCardTitle>
      </BaseCardHeader>

      <BaseCardContent class="grid gap-5">
        <form class="grid gap-4" @submit.prevent="onSubmit">
          <div class="grid gap-2">
            <BaseLabel for-id="email">E-mail</BaseLabel>
            <BaseInput
              id="email"
              v-model="form.email"
              type="email"
              placeholder="seuemail@exemplo.com"
              :disabled="isSubmitting"
            />
            <p v-if="errors.email" class="text-xs text-red-500">
              {{ errors.email }}
            </p>
          </div>

          <div class="grid gap-2">
            <BaseLabel for-id="password">Senha</BaseLabel>
            <BaseInput
              id="password"
              v-model="form.password"
              type="password"
              placeholder="Sua senha"
              :disabled="isSubmitting"
            />
            <p v-if="errors.password" class="text-xs text-red-500">
              {{ errors.password }}
            </p>
          </div>

          <BaseButton
            type="submit"
            :disabled="isSubmitting"
            class="w-full"
          >
            {{ isSubmitting ? "Entrando..." : "Entrar" }}
          </BaseButton>
        </form>

        <!-- Divider -->
        <div class="flex items-center gap-3 my-1">
          <div class="h-px flex-1 bg-slate-800" />
          <span class="text-xs text-slate-400">ou</span>
          <div class="h-px flex-1 bg-slate-800" />
        </div>

        <!-- Google -->
        <div class="flex justify-center">
          <div ref="googleBtnEl"></div>
        </div>
      </BaseCardContent>
    </BaseCard>
  </div>
</template>
