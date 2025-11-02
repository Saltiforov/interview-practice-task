<script setup lang="ts">
import type { ITodoList } from "~/interfaces/TodoList";
const props = defineProps<{ todos: ITodoList, error: string }>();

const isItemsExist = computed(() => props.todos.list.length > 0);

</script>

<template>
  <div class="todo-list">
    <template v-if="isItemsExist">
      <TodoListItem class="todo-list-item" v-for="todo in todos.list"  :key="todo" :item="todo" />
      <span v-if="error" style="color: red"> {{ error }} </span>
    </template>
    <span v-else>
      <p>No todos yet</p>
    </span>
  </div>
</template>

<style scoped>
.todo-list {
  display: flex;
  justify-content: center;
  flex-direction: column;
  margin: 0 auto;
}

.todo-list-item {
  min-height: 30px;
  background-color: olivedrab;
  min-width: 400px;
  margin-bottom: 20px;
}
</style>
