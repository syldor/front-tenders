<template>
  <div class="base-metric py-1 px-2">
    <div class="base-metric-label font-bold">
      <slot name="label">{{ capitalizeFirst(label) }}</slot>
    </div>
    <div class="base-metric-value">
      {{ formatedValue }}
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { capitalizeFirst } from "@/helpers";
import { formatNumber } from "@/helpers";
import { computed } from "vue";

const props = defineProps<{
  label?: string;
  value?: number | string;
  title?: boolean;
}>();

const formatedValue = computed(() => formatNumber(props.value, 0));
</script>

<style>
.base-metric {
  border: solid #dce3ee 1px;
  
  flex: 1;
}

.base-metric-label {
  color: #6c7484;
  font-weight: 400;
  font-size: 14px;
}

.base-metric-value {
  font-weight: 500;
  font-size: 22px;
}
</style>
