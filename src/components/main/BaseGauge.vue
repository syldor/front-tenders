<template>
  <div class="base-gauge" :style="{ width: `${totalWidthInPx}px` }">
    <div class="progress" :style="{ width: `${progressWidth}px` }"></div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
const props = defineProps<{
  total: number;
  progress: number;
}>();

const totalWidthInPx = ref(50);
const progressWidth = computed(() =>
  Math.round((props.progress * totalWidthInPx.value) / props.total)
);
</script>

<style>
.base-gauge {
  height: 5px;
  background-color: #D9D9D9;
  border-radius: 15px;
}

.progress {
  height: 5px;
  background-color: green;
  border-top-left-radius: 15px;
  border-bottom-left-radius: 15px;
}
</style>
