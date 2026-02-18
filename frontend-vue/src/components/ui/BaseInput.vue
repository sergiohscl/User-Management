<script setup lang="ts">
import { computed } from "vue";
import { cva } from "@/lib/cva";

interface Props {
  modelValue?: string | number;
  type?: string;
  placeholder?: string;
  disabled?: boolean;
  variant?: "default" | "ghost";
  size?: "sm" | "md" | "lg";
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  type: "text",
  variant: "default",
  size: "md",
  disabled: false,
});

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
  (e: "blur"): void;
  (e: "focus"): void;
}>();

const inputStyles = cva(
  "w-full rounded-md outline-none transition-colors disabled:opacity-60 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        default:
          "bg-slate-950 border border-slate-800 text-slate-200 placeholder:text-slate-600 focus:border-slate-600",
        ghost:
          "bg-transparent border border-slate-800 text-slate-200 placeholder:text-slate-600 focus:border-slate-600",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-10 px-3 text-sm",
        lg: "h-11 px-4 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

const classes = computed(() =>
  inputStyles({ variant: props.variant, size: props.size, class: props.class })
);

function onInput(e: Event) {
  const val = (e.target as HTMLInputElement).value;
  emit("update:modelValue", val);
}
</script>

<template>
  <input
    :type="type"
    :placeholder="placeholder"
    :disabled="disabled"
    :value="modelValue ?? ''"
    :class="classes"
    @input="onInput"
    @blur="$emit('blur')"
    @focus="$emit('focus')"
  />
</template>
