<template>
  <v-tooltip :text=text >
    <template v-slot:activator="{ props }">
      <v-icon v-bind="props" class="cursor small">mdi-information-outline</v-icon>
    </template>
  </v-tooltip>
</template>

<script setup lang="ts">
const props = defineProps<{
  text: string;
}>();

</script>

<style lang="css" scoped>
.small {
  font-size: 15px;
}
</style>