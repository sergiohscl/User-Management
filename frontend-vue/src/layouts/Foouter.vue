<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<template>
  <footer class="w-full border-t border-slate-200 dark:border-slate-800 mt-auto">
    <div
      class="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm"
    >
      <span class="text-slate-600 dark:text-slate-400">
        © {{ year }} Gerenciamento de Usuários
      </span>

      <span class="text-slate-500 dark:text-slate-500">
        Desenvolvido com Vue • Node • Typescript • Express • Prisma • JWT • Tailwind CSS
      </span>
    </div>
  </footer>
</template>
