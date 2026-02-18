<script setup lang="ts">
import { computed } from "vue";
import { cva } from "@/lib/cva";

interface Props {
  forId?: string;
  variant?: "default" | "muted";
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
});

const labelStyles = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
  {
    variants: {
      variant: {
        default: "text-slate-200",
        muted: "text-slate-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const classes = computed(() => labelStyles({ variant: props.variant, class: props.class }));
</script>

<template>
  <label :for="forId" :class="classes">
    <slot />
  </label>
</template>
