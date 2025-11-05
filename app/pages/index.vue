<script setup lang="ts">
import type {ITodoItem} from "~/interafaces/Todo";
import type {IFilter} from "~/interafaces/Filter";

const list = ref<ITodoItem[]>([])

const isTodoExistInList = (todo: ITodoItem): boolean => {
  const isDuplicateName = !!list.value.find(item => item.name === todo.name);
  const isDuplicateStartDate = !!list.value.find(item => item.startDate === todo.startDate);
  const duplicateStartDate = list.value.find(item => item.startDate === todo.startDate);

  const isDuplicateForStartTimeInDays = isDuplicateStartDate
      && duplicateStartDate
      && duplicateStartDate.startTime === todo.startTime;

  return isDuplicateName || isDuplicateStartDate || isDuplicateForStartTimeInDays || false;
}

const addNewListItem = (todo: ITodoItem) => {
  if (isTodoExistInList(todo)) return;

  list.value.unshift(todo);
}

const onChangeFilters = (filter: IFilter) => {
  list.value = [...list.value].sort((a, b) => {
    const av = Date.parse(a[filter.sortBy] ?? '');
    const bv = Date.parse(b[filter.sortBy] ?? '');

    return av - bv
  });
}

</script>

<template>
  <div class="container">
    <Filters @change="onChangeFilters"/>
    <TodoList :list="list" />
    <UIForm @add-todo="addNewListItem"/>
  </div>
</template>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
