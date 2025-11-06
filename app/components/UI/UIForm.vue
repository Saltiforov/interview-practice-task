<script setup lang="ts">
import UIButton from "~/components/UI/UIButton.vue";
import UIInput from "~/components/UI/UIInput.vue";
import UISelect from "~/components/UI/UISelect.vue";

const addNewTask = (todo) => {

}
</script>

<template>
  <form @submit="addNewTask">
    <UIInput/>
    <UISelect/>
    <UIButton type="submit" label="Add a new task" />
  </form>
</template>

<style scoped>

</style>
