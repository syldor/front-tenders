<template>
  <div class="d-flex flex-column" v-if="show">
    <v-btn
      :loading="updateStripeLoading"
      color="primary"
      variant="text"
      size="x-small"
      prepend-icon="mdi-stripe"
      @click="updateStripe"
    >
      Update Stripe
    </v-btn>
    <div class="ma-4" v-for="sysTable in sysTables" :key="sysTable.tableName" v-if="!updateStripeLoading">
      <SysTableCRUD
        :headers="sysTable.headers"
        :tableName="sysTable.tableName"
        :title="sysTable.title"
        :parentTables="sysTable.parentTables"
        :primaryKey="sysTable.primaryKey"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import SysTableCRUD from "@/components/main/SysTableCRUD.vue";
import MainService from "@/services/MainService";

const show = ref(true);

const sysTables = ref([
  {
    tableName: "usage_plan",
    title: "Usage plan",
    primaryKey: "id",
    headers: [
      { name: "id", type: "number" },
      { name: "name", type: "string" },
      { name: "description", type: "string" },
      { name: "plan_level", type: "number" },
      { name: "stripe_id", type: "string" },
      { name: "available_projects", type: "number" },
      { name: "initial_translation_quota", type: "number" },
      { name: "active", type: "boolean" },
    ],
  },
  {
    tableName: "plan_pricing",
    title: "Plan pricing",
    primaryKey: "id",
    headers: [
      { name: "id", type: "string" },
      { name: "price", type: "string" },
      { name: "currency", type: "string" },
      { name: "stripe_id", type: "string" },
      { name: "periodicity", type: "string" },
      { name: "usage_plan_id", type: "string" },
    ],
    parentTables: [
      {
        name: "usage_plan",
        column: "usage_plan_id",
        primaryKey: "id",
        label: "name",
      },
    ],
  },
  {
    tableName: "quota_pricing",
    title: "Quota pricing",
    primaryKey: "id",
    headers: [
      { name: "id", type: "string" },
      { name: "price", type: "string" },
      { name: "currency", type: "string" },
      { name: "number_of_units", type: "string" },
      { name: "quota_type", type: "string" },
      { name: "stripe_id", type: "string" },
    ],
  },
]);


const updateStripeLoading = ref(false);

const updateStripe = async () => {
  updateStripeLoading.value = true;
  await MainService.updateStripe();
  updateStripeLoading.value = false;
};
</script>
