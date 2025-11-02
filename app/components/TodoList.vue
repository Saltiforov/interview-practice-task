<script setup lang="ts">
import VInput from "~/UI/VInput.vue";
import VButton from "~/UI/VButton.vue";
import {AllowedBtnTypes} from "~/enums/allowed-btn-types";
import type {ITaskList} from "~/interafaces/task";


const btnText = 'Add new task'
const emptyTodoList = 'No todos yet'

const tasks = ref<ITaskList>({
  list: [],
  count: 0
});
const newTask = ref('');

const addNewTask = (taskEL): void => {
  console.log('taskEL', taskEL);
  console.log('taskEL', taskEL.value);
  const task = {
    id: Math.random().toString(36).slice(2, 10),
    name: newTask.value,
  }
  tasks.value.list.push(task)
  tasks.value.count++

  newTask.value = '';
}

onUpdated(() => {
  console.count('RENDER count')
})

const isTaskExist = computed(() => tasks.value.list.length > 0);
const taskList = computed(() => tasks.value.list);
</script>

<template>
  <div class="">
    <h1>TODO LIST</h1>
    <div v-if="isTaskExist" class="todo__list-block">
      <div class="todo__list-item list__item mb-10" v-for="task in taskList" :key="task.id">
        <span class="list__item-index"> Id of element: {{ task.id }}} </span>
        <p class="list__item-name"> name: {{ task.name }} </p>
      </div>
    </div>
    <div v-else class="todo__list-nt">
      {{ emptyTodoList }}
    </div>
  </div>

  <div class="todo__list-form">
    <form @submit.prevent="addNewTask">
      <VInput placeholder="Add new task" type="text"/>
      <VButton :text="btnText" :type="AllowedBtnTypes.SUBMIT"/>
    </form>
  </div>
</template>

<style scoped>
.mb-10 {
  margin-bottom: 10px;
}
</style>
