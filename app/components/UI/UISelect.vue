<script setup lang="ts">
const selectedLabels = defineModel<string[]>({ default: [] });
const props = defineProps<{options: any[]}>()
</script>

<template>
  <select v-model="selectedLabels" multiple>
    <option v-for="option in options" :value="option">{{ option }}</option>
  </select>
</template>

<style scoped>

</style>
