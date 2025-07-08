<template>
  <v-skeleton-loader class="ma-4" type="card" v-if="!tender"></v-skeleton-loader>
  <div class="d-flex flex-column flex-1" v-else>
  </div>
</template>

<script setup>
import MainService from "@/services/MainService";
import { ref, computed, onMounted } from "vue";
import store from "@/store";
import { useRoute } from "vue-router";

const route = useRoute();


const tender = ref(null);
const tenderId = computed(() => route.params.pid);

const isLoggedIn = computed(() => store.state.authentication.isUserLoggedIn);

const loadTender = async () => {
  const payload = (await MainService.getTender(tenderId.value)).data;
  if (payload) {
    tender.value = payload
  }
};

onMounted(() => {
  loadTender();
});
</script>

<style scoped>
.v-select {
  max-width: 300px;
}

.v-select>>>.v-input__details {
  display: none;
}
</style>
