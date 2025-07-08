<template>
  <v-tooltip location="top" :disabled="!disabled">
    <template v-slot:activator="{ props }">
      <div class="d-flex flex-column" :class="{'width-100': fullWidth}" v-bind="props"><slot :disabled="disabled"></slot></div>
    </template>
    <span v-if="firstUnMetCondition">{{ firstUnMetCondition.text }}</span>
  </v-tooltip>
</template>


<script setup lang="ts">
import type { Disability } from '@/types';
import { computed } from 'vue';

const props = defineProps<{
  conditions: Disability[];
  fullWidth?: boolean;
}>();


const disabled = computed(() => {
  return props.conditions.some(condition => condition.condition.value);
})

const firstUnMetCondition = computed(() => {
  return props.conditions.find(condition => condition.condition.value);
})

</script>