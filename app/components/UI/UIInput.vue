<script setup lang="ts">
interface IInput {
  type: string;
  placeholder: string;
}

const input = defineModel<string>();
 defineProps<IInput>()
</script>

<template>
  <input v-model.trim="input" :type :placeholder @keydown.enter="submitValue"></input>
</template>

<style scoped>

</style>
