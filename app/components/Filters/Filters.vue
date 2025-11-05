<script setup lang="ts">
const emit = defineEmits(['change'])

const changeFilters = () => {
  emit('change', {
    sortBy: 'createdAt',
    orderBy: 'asc'
  })
}
</script>

<template>
  <UIButton @click="changeFilters">
    Sort by creation task
  </UIButton>
</template>

<style scoped>

</style>
