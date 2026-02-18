<script setup lang="ts">
import AppBackground from "@/layouts/AppBackground.vue";
</script>
<template>
  <AppBackground />
  <div class="min-h-screen flex items-center justify-center p-6">
    <div class="w-full max-w-md">
      <slot />
      <router-view />
    </div>
  </div>
</template>
