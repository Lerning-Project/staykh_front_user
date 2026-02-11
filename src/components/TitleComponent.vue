<template>
  <component
    :is="as"
    :class="[
      baseClass,
      sizeClass,
      weightClass,
      colorClass,
      align
    ]"
  >
    <slot>Welcome to StayKH</slot>
  </component>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  as: { type: String, default: 'h1' }, // h1, h2, p, span
  size: { type: String, default: 'xl' }, // sm | md | lg | xl | 2xl
  weight: { type: String, default: 'semibold' }, // light | normal | medium | semibold | bold
  color: { type: String, default: 'gray-900' }, // tailwind text color
  align: { type: String, default: 'text-center' }, // text-left | text-center | text-right
})

const baseClass = 'tracking-tight'

const sizeClass = computed(() => ({
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl sm:text-2xl',
  '2xl': 'text-2xl sm:text-3xl',
}[props.size]))

const weightClass = computed(() => ({
  light: 'font-light',
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
}[props.weight]))

const colorClass = computed(() => `text-${props.color}`)
</script>
