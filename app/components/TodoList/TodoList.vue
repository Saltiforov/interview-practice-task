<script setup lang="ts">
const props = defineProps<{ list: any[] }>();

const isListExist = computed(() => props.list.length > 0)
</script>

<template>
  <div class="todo-list">
    <template v-if="isListExist" >
      <TodoListItem v-for="item in list" :key="item.id" :item="item" />
    </template>
    <span v-else>
      empty list
    </span>
  </div>
</template>

<style scoped>

</style>
