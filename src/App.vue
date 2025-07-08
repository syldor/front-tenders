<template>
  <v-app>
    <router-view />
  </v-app>
</template>

<script setup lang="ts">
import { useRefreshUser } from "@/useRefreshUser";
import "@/assets/css/main.css"

useRefreshUser();
</script>
