<template class="ma-5">
  <ReadOnlyTable table-name="email_sent" :headers="headers">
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
  { name: "id" },
  { name: "user_id" },
  { name: "mail_type", clickable: true },
  { name: "content", hide: true },
  { name: "subject", clickable: true },
  { name: "mail_from", clickable: true, hide: true },
  { name: "mail_to", clickable: true },
  { name: "response", hide: true },
  { name: "time", type: "date" },
])

</script>