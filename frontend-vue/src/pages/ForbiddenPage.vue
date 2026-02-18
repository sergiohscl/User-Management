<script setup lang="ts">
import BaseCard from "@/components/ui/BaseCard.vue";
import BaseCardHeader from "@/components/ui/BaseCardHeader.vue";
import BaseCardTitle from "@/components/ui/BaseCardTitle.vue";
import BaseCardContent from "@/components/ui/BaseCardContent.vue";
import BaseButton from "@/components/ui/BaseButton.vue";
</script>

<template>
  <div class="px-8 pt-46 flex justify-center items-start">
    <BaseCard class="max-w-md">
      <BaseCardHeader>
        <BaseCardTitle class="text-slate-200">Acesso negado</BaseCardTitle>
      </BaseCardHeader>

      <BaseCardContent class="grid gap-4">
        <p class="text-sm text-slate-400">
          Você não tem permissão para acessar esta página.
        </p>

        <div class="flex gap-2">
          <BaseButton as="link" to="/me" variant="outline" class="text-slate-500">
            Voltar
          </BaseButton>

          <BaseButton as="link" to="/auth/login" class="text-slate-200">
            Ir para login
          </BaseButton>
        </div>
      </BaseCardContent>
    </BaseCard>
  </div>
</template>
