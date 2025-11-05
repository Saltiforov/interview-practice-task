<script setup lang="ts">
import type { ITodoItem } from "~/interafaces/Todo";

const props = defineProps<{ item: ITodoItem }>()
</script>

<template>
  <div class="todo-list-item">
    <div class="list-item list-item-name">
      Name: {{ item.name }}
    </div>
    <div class="list-item list-item-startDate">
      Start date: {{ item.startDate }}
    </div>
    <div class="list-item list-item-startTime">
     Start time: {{ item.startTime }}
    </div>
  </div>
</template>

<style scoped>
.todo-list-item {
  display: flex;
  flex-direction: column;
  padding: 10px;
  margin-bottom: 10px;
  border: 2px solid black;
  border-radius: 4px;
}

.list-item {
  margin-right: 4px;
}
</style>
