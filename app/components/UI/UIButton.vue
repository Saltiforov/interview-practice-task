<script setup lang="ts">
interface IButton {
  type: 'button' | 'submit';
}
defineProps<IButton>()
</script>

<template>
  <button :type>
    <slot></slot>
  </button>
</template>

<style scoped>

</style>
