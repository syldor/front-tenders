<template>
  <div>
    <HomeTopBar></HomeTopBar>

    <router-view />

    <HomeFooter></HomeFooter>
  </div>
</template>

<script setup lang="ts">
import HomeTopBar from "@/components/main/HomeTopBar.vue";
import HomeFooter from "@/components/main/HomeFooter.vue";
</script>

<style scoped></style>
