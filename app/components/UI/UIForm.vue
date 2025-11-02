<script setup lang="ts">
const input = defineModel<string>();

const emit = defineEmits(['addTodo']);

const onSave = () => {
  emit('addTodo', input.value);
  resetInput();
}

const resetInput = () => {
  input.value = '';
}
</script>

<template>
  <form action="" @submit.prevent="onSave">
    <UIInput v-model.trim="input" type="input" placeholder="What needs to be done." />
    <UIButton type="submit">
      Add
    </UIButton>
  </form>
</template>

<style scoped>

</style>
