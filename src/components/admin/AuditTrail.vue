<template class="ma-5">
  <ReadOnlyTable table-name="audit_trail" :headers="headers" :initial-n="2">
    <template #info="{ selectedItem }">
      <h2 class="mb-2">{{ selectedItem.subject }}</h2>
      <div class="mb-2" v-html="selectedItem.content"></div>
      <div>
        {{ selectedItem.response }}
      </div>
    </template>
  </ReadOnlyTable>
</template>

<script setup lang="ts">
import { ref } from "vue";
import ReadOnlyTable from "@/components/main/ReadOnlyTable.vue";

const headers = ref([
  { name: "UserAccount.email" },
  { name: "user_id" },
  { name: "route" },
  { name: "method" },
  { name: "function_name" },
  { name: "time", type: 'date' },
])

</script>