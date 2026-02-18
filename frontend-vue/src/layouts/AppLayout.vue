<script setup lang="ts">
import AppNavbar from "@/layouts/AppNavbar.vue";
import Footer from "@/layouts/Foouter.vue";
import AppBackground from "@/layouts/AppBackground.vue";
</script>

<template>
  <AppBackground />

  <div class="h-screen flex flex-col overflow-hidden">
    <AppNavbar />

    <main class="flex-1 overflow-hidden">
      <div class="mx-auto max-w-5xl px-4 py-6">
        <router-view />
      </div>
    </main>

    <Footer />
  </div>
</template>
