<template>
  <div v-if="store.state.authentication.user">
    <v-alert density="compact" icon="$logo" v-if="userIsTrial" color="primary" variant="outlined" title="You are on free trial">
      <p>Upload one file and try the translation for 10,000 characters and half of the spreads, so you can test the usage
      before deciding to subscribe. </p>
      <p>To be able to translate whole document, take a subscription (on-click cancellation), which comes with free characters. 
        Depending on the length of your file, you may need to buy more characters.
      </p>
    </v-alert>
  </div>
</template>

<script setup lang="ts">
import { useAccess } from "@/useAccess";
import { computed } from "vue";
import store from "@/store";


const {
  userIsTrial,
} = useAccess(computed(() => store.state.authentication.user));


</script>
