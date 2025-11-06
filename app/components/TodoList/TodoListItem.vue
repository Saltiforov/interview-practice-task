<script setup lang="ts">
import type {ITodoListItem} from "~/interafaces/Todo";

defineProps<{ todo: ITodoListItem }>()
</script>

<template>
  <div class="todo-list-item">
    <div class="list-item-title">
      Name {{ todo.title }}
    </div>
    <div class="list-item-status">
      Task status {{ todo.state }}
    </div>
  </div>
</template>

<style scoped>

</style>
