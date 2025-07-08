<template>
  <v-toolbar color="primary" hide fixed class="px-8">

    <router-link class="ma-2 normal-text d-flex align-center" :to="{name: 'tenders-list'}">
      <img src="/logo-white.svg" class="mr-2"></img> <span class="text-white nav-brand">{{
        brand
        }}</span>
    </router-link>
    <v-spacer></v-spacer>
    <v-menu v-if="mobile">
      <template v-slot:activator="{ props: activatorProps }">
        <v-btn icon v-bind="activatorProps">
          <v-icon>mdi-dots-vertical</v-icon>
        </v-btn>
      </template>
      <v-list class="pa-2 d-flex flex-column">
        <TopBarElements :is-user-logged-in="isUserLoggedIn" :user="user"/>        
      </v-list>
    </v-menu>

    <div v-else class="d-flex align-center">
      <TopBarElements :is-user-logged-in="isUserLoggedIn" :user="user"/>
    </div>

  </v-toolbar>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { COMPANY_NAME } from '@/helpers';
import { useDisplay } from 'vuetify'
import TopBarElements from '@/components/main/TopBarElements.vue';
import store from "@/store";


const { mobile } = useDisplay()


const isUserLoggedIn = computed(() => store.state.authentication.isUserLoggedIn)
const user = computed(() => store.state.authentication.user)


const brand = ref(COMPANY_NAME)

</script>
<style scoped>

.nav-brand {
  font-size: 2em;
  font-weight: 800;
  line-height: 0.9em;
}

</style>
