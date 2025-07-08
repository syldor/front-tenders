<template>
  <v-toolbar color="white py-2 px-8 elevation-1">
    <img src="/logo.svg" class="logo mr-2" /><span
      class="text-primary text-h3 font-weight-bold"
      >{{ brand }}</span
    >
    <v-spacer></v-spacer>
    <v-menu v-if="mobileView">
      <template v-slot:activator="{ props: activatorProps }">
        <v-btn icon v-bind="activatorProps">
          <v-icon>mdi-dots-vertical</v-icon>
        </v-btn>
      </template>
      <v-list>
        <v-btn
          v-if="store.state.authentication.isUserLoggedIn"
          color="primary"
          variant="outlined"
          :to="{ name: 'tenders-list' }"
        >
          <v-icon color="primary" class="mr-2"> mdi-arrow-right </v-icon>
          Access
        </v-btn>
        <v-btn
          v-if="!store.state.authentication.isUserLoggedIn"
          class="ma-2"
          color="primary"
          variant="outlined"
          :to="{ name: 'login' }"
        >
          Login
        </v-btn>
        <v-btn
          v-if="!store.state.authentication.isUserLoggedIn"
          class="ma-2"
          color="primary"
          variant="flat"
          :to="{ name: 'register' }"
        >
          Register
        </v-btn>
      </v-list>
    </v-menu>
    <div v-else>
      <v-btn
        v-if="store.state.authentication.isUserLoggedIn"
        color="primary"
        variant="outlined"
        :to="{ name: 'tenders-list' }"
      >
        <v-icon color="primary" class="mr-2"> mdi-arrow-right </v-icon>
        Access
      </v-btn>
      <v-btn
        v-if="!store.state.authentication.isUserLoggedIn"
        class="ma-2"
        color="primary"
        variant="outlined"
        :to="{ name: 'login' }"
      >
        Login
      </v-btn>
      <v-btn
        v-if="!store.state.authentication.isUserLoggedIn"
        class="ma-2"
        color="primary"
        variant="flat"
        :to="{ name: 'register' }"
      >
        Register
      </v-btn>
    </div>
  </v-toolbar>
</template>

<script setup>
import { ref } from "vue";
import store from "@/store";
import { useWindow } from "@/useWindow";
import { COMPANY_NAME } from "@/helpers";

const brand = ref(COMPANY_NAME);

const { mobileView } = useWindow();
</script>
<style scoped></style>
