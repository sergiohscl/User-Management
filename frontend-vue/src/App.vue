<script setup lang="ts">
import { Toaster } from "vue-sonner";
</script>

<template>
   <Toaster
    position="bottom-center"
    rich-colors
    close-button
  />  
  <router-view />
</template>
