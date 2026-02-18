<template>
  <!-- Base preta -->
  <div class="fixed inset-0 -z-30 bg-black"></div>

  <!-- Glow central -->
  <div
    class="fixed inset-0 -z-20 pointer-events-none"
    style="
      background: radial-gradient(
        ellipse at center,
        rgba(255, 255, 255, 0.25) 0%,
        rgba(0, 0, 0, 0.85) 50%,
        rgba(0, 0, 0, 1) 100%
      );
    "
  ></div>

  <!-- Escurecimento lateral -->
  <div
    class="fixed inset-0 -z-10 pointer-events-none"
    style="
      background: radial-gradient(
        ellipse at center,
        rgba(0, 0, 0, 0) 0%,
        rgba(0, 0, 0, 0.85) 65%,
        rgba(0, 0, 0, 1) 100%
      );
    "
  ></div>

  <!-- Título -->
  <h1
    class="fixed top-6 left-1/2 -translate-x-1/2 z-10 pointer-events-none text-3xl font-semibold text-zinc-100"
  >
    Gerenciamento de Usuários
  </h1>
</template>
