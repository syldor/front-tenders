<template>
  <v-footer class="bg-primary pa-4">
    <v-container>
      <v-row>
        <v-col class="d-flex justify-space-between align-start">
          <div class="d-flex flex-column">
            <div class="d-flex">
              <img src="/logo-white.svg" class="logo mr-2" />
              <span class="text-white text-h3 font-weight-bold">{{
                brand
              }}</span>
            </div>
            <div>{{ CONTACT_INFO }}</div>
          </div>

          <div class="d-flex flex-column">
            <h2>Support</h2>
            <a :href="`${landingURLNoSlash}/terms`" class="normal-text"
              >Terms of services</a
            >
            <a :href="`${landingURLNoSlash}/privacy`" class="normal-text"
              >Privacy policy</a
            >
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-footer>
</template>

<script setup>
import { ref } from "vue";
import { COMPANY_NAME, CONTACT_INFO } from "@/helpers";
import { landingURLNoSlash } from "@/helpers";

const brand = ref(COMPANY_NAME);
</script>
<style scoped></style>
