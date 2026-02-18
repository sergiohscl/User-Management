<script setup lang="ts">
import { computed } from "vue";
import { cva } from "@/lib/cva";

interface Props {
  src?: string | null;
  alt?: string;
  fallbackText?: string;
  size?: "sm" | "md" | "lg" | "xl";
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  size: "md",
  fallbackText: "U",
});

const wrapperStyles = cva(
  "rounded-full overflow-hidden bg-slate-700 flex items-center justify-center",
  {
    variants: {
      size: {
        sm: "w-9 h-9",
        md: "w-12 h-12",
        lg: "w-16 h-16",
        xl: "w-20 h-20",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

const wrapperClass = computed(() => wrapperStyles({ size: props.size, class: props.class }));

const initials = computed(() => {
  const t = (props.fallbackText || "U").trim();
  return t.slice(0, 2).toUpperCase();
});
</script>

<template>
  <div :class="wrapperClass">
    <img
      v-if="src"
      :src="src"
      :alt="alt || 'Avatar'"
      class="w-full h-full object-cover"
    />
    <span v-else class="text-slate-200 text-xs font-semibold">
      {{ initials }}
    </span>
  </div>
</template>
