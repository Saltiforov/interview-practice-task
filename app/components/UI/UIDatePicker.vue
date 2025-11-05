<script setup lang="ts">

const dateInput = defineModel()

const today = new Date().toISOString().split('T')[0]

</script>

<template>
  <input v-model="dateInput" :min="today" type="date"></input>
</template>

<style scoped>

</style>
