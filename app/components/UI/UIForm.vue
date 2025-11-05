<script setup lang="ts">
import type {ITodoItem} from "~/interafaces/Todo";

const emit = defineEmits(['add-todo'])
const todo = reactive<ITodoItem>({
  name: '',
  startDate: null,
  startTime: null,
  createdAt: '',
})

const resetData = () => {
  todo.name = ''
  todo.startDate = null
  todo.startTime = null
  todo.createdAt = ''
}

const addNewTodo = () => {
  todo.createdAt = new Date().toISOString();
  const newTodo = { ...toRaw(todo) };

  emit('add-todo', newTodo);
  resetData();
}
</script>

<template>
  <form @submit.prevent="addNewTodo">
    <UIInput v-model="todo.name" name="name" type="text" required placehodle="add new todo" />
    <UIDatePicker v-model="todo.startDate" name="date" required placehodle="add new data for todo" />
    <UITimePicker v-model="todo.startTime" name="time" required placehodle="add new time for todo" />
    <UIButton>
      Add
    </UIButton>
  </form>
</template>

<style scoped>

</style>
