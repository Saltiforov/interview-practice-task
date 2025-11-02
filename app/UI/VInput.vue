<script setup lang="ts">
const { placeholder, type, modelValue } = defineProps<{placeholder: string, type: string, modelValue: string}>();

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <input
      :value="modelValue"
      @input="emit('update:modelValue', $event?.target?.value)"
      :placeholder="placeholder"
      :type="type"
  >
</template>

<style scoped>

</style>
