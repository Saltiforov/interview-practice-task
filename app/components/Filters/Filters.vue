<script setup lang="ts">
import UICheckbox from "~/components/UI/UICheckbox.vue";
import {debounce} from "~/utils";
const emit = defineEmits(['change'])
const filter = reactive({ q:'', onlyOpen:false, labels:[] as string[] })

const emitChange = debounce(() => {
  emit('change', {
    ...filter,
    labels: [...filter.labels]
  })
}, 300)

watch(filter, () => emitChange(), { deep: true })

const ALL_LABELS = [
  'bug',
  'feature',
  'docs',
  'refactor',
  'urgent',
  'good-first'
]
</script>

<template>
  <div class="filters">
    {{ filter }}
    <div class="filters__search">
      <UIInput v-model="filter.q"/>
    </div>
    <div class="filters__select-open">
      <UICheckbox v-model="filter.onlyOpen"/>
    </div>
    <div class="filters__select-labels">
      <UISelect v-model="filter.labels" :options="ALL_LABELS"/>
    </div>
  </div>
</template>

<style scoped>

</style>
