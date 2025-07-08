<template>
  <v-layout class="rounded rounded-md">
    <v-navigation-drawer>
      <v-list>
        <v-list-item
          v-for="menu in items"
          :key="menu.title"
          link
          :to="{ name: menu.route }"
          density="compact"
          nav
        >
          <template v-slot:prepend>
            <v-icon>{{ menu.icon }}</v-icon>
          </template>

          <v-list-item-title class="textalign">{{
            menu.title
          }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main class="d-flex flex-column" style="min-height: 300px">
      <router-view class="ma-4"/>
    </v-main>
  </v-layout>
</template>

<script setup lang="ts">
import { ref } from "vue";

const items = ref([
  {
    title: "Users",
    icon: "mdi-account-multiple",
    route: "user-list",
  },
  {
    title: "Static data",
    icon: "mdi-database",
    route: "static",
  },
  {
    title: "Emails sent",
    icon: "mdi-mail",
    route: "emails",
  },
  {
    title: "Audit trail",
    icon: "mdi-eye",
    route: "audit",
  },
]);
</script>
