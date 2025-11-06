<script setup lang="ts">
  import type { ITodoList } from "~/interafaces/Todo";

  const props = defineProps<{ todos: ITodoList }>()

  const isListFilled = computed(() => props.todos.items.length > 0);
</script>

<template>
  <div class="todo-list">
    <template v-if="isListFilled">
      <TodoListItem  v-for="todo in todos.items" :todo />
    </template>
    <span v-else>
      Empty list
    </span>
  </div>
</template>

<style scoped>

</style>
