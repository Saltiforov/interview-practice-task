<script setup lang="ts">

import type { AllowedBtnTypes } from "~/enums/allowed-btn-types";

const { text, type } = defineProps<{text: string, type: AllowedBtnTypes}>();
</script>

<template>
  <button :type="type" >{{ text }}</button>
</template>

<style scoped>

</style>
