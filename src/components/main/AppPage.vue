<template>
  <div>
    <TopBar></TopBar>

    <router-view />
  </div>
</template>

<script setup lang="ts">
import TopBar from "@/components/main/TopBar.vue";
</script>

<style scoped></style>
