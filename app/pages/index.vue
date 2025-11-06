<script setup lang="ts">
import { fetchIssues } from '~/services/api/api'
import type {IIssue} from "~/interafaces/Todo";

const filter = reactive({
  q: '',
  onlyOpen: false,
  labels: []
})

const issues = ref<IIssue>({
  availableLabels: [],
  items: [],
  total: 0,
});


const params = computed(() => {
  return {
    q: filter.q,
    onlyOpen: filter.onlyOpen,
    labels: filter.labels,
    page: 1,
    pageSize: 10
  }
}) as any

watch(() => params.value, async (value) => {
  console.log('WATCH', value)
  const res = await fetchIssues(params.value);
  issues.value = { ...res }
  console.log('res', res)
  console.log('issues.value ', issues.value )
});

const onChangeFilters = (item) => {
  filter.q = item.q
  filter.onlyOpen = item.onlyOpen
  filter.labels = item.labels
}



</script>

<template>
  <div class="container">
    <Filters @change="onChangeFilters"/>
<!--    <TodoList :todos="todos" />-->
  </div>
</template>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
