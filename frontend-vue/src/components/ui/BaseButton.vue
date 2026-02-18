<script setup lang="ts">
import { computed } from "vue";
import { cva } from "@/lib/cva";

interface Props {
  variant?: "default" | "outline" | "destructive" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  as?: "button" | "link";
  to?: string;
  type?: "button" | "submit" | "reset";
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
  size: "md",
  disabled: false,
  as: "button",
  type: "button",
});

const buttonStyles = cva(
  "inline-flex items-center justify-center rounded-md font-medium transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        default: "bg-slate-200 text-slate-900 hover:bg-white",
        outline: "border border-slate-700 text-slate-300 hover:bg-slate-800",
        destructive: "bg-red-600 text-white hover:bg-red-700",
        ghost: "bg-transparent text-slate-200 hover:bg-white/10",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-11 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

const classes = computed(() => buttonStyles({ variant: props.variant, size: props.size, class: props.class }));
</script>

<template>
  <RouterLink v-if="as === 'link' && to" :to="to" :class="classes">
    <slot />
  </RouterLink>

  <button v-else :type="type" :disabled="disabled" :class="classes">
    <slot />
  </button>
</template>
