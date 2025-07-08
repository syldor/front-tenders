<template>
  <v-btn
    class="ma-2"
    :to="{ name: 'subscription' }"
    prepend-icon="mdi-tag-heart"
    v-if="isUserLoggedIn"
  >
    Manage subscriptions
  </v-btn>
  <div v-if="isUserLoggedIn">
    <v-icon>mdi-account-circle</v-icon>
    {{ user ? user.email : "" }}
  </div>
  <v-btn
    id="admin-button"
    class="ma-2"
    v-if="isUserLoggedIn && user && user.admin"
    :to="{ name: 'user-list' }"
  >
    <v-icon>mdi-cog</v-icon>
  </v-btn>
  <v-btn
    id="logout-button"
    class="ma-2"
    variant="outlined"
    v-if="isUserLoggedIn"
    @click="logout()"
  >
    Logout <v-icon>mdi-logout</v-icon>
  </v-btn>
  <v-btn class="ma-2" id="login-button" variant="outlined" v-else :to="{ name: 'login' }">
    Login <v-icon>mdi-login</v-icon>
  </v-btn>
</template>

<script setup lang="ts">
import { useLogout } from "@/useLogout";
import type { User } from "@/types";


const props = defineProps<{
  isUserLoggedIn: boolean;
  user: User | null;
}>();


const { logout } = useLogout();

</script>
