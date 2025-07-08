<template>
  <v-icon color="blue" class="mr-2" @click="showDetails(id)">
    mdi-arrow-right
  </v-icon>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";

const router = useRouter();
defineProps({
  id: { type: String, required: true },
});

const showDetails = (pid: string) => {
  router.push({
    name: "project-translation",
    params: { pid },
  });
};
</script>

<style></style>
