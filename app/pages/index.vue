<script setup lang="ts">
import type { ITodoList } from "~/interfaces/TodoList";
import { useValidate } from "~/composables/useValidate";

const todoList = ref<ITodoList>({
  list: [],
  count: 0,
})

const { errorMessage, validateForDuplicate } = useValidate(todoList);

const addNewTodo = (newTodo: string) => {
  const { isDuplicate, isValueEmpty } = validateForDuplicate(newTodo);

  if (isDuplicate || isValueEmpty) return;

  todoList.value.list.push(newTodo)
}
</script>

<template>
  <div class="container">
    <TodoList :todos="todoList" :error="errorMessage"/>
    <UIForm @add-todo="addNewTodo"/>
  </div>
</template>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
