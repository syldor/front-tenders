/* eslint-disable prettier/prettier */
<template>
  <v-container v-if="store.state.authentication.user">
   

    <v-row>
      <v-col>
        <div class="d-flex justify-space-between">
          
        </div>
        <v-text-field v-if="showSearch" v-model="search" label="Search" single-line hide-details></v-text-field>
        <v-data-table :search="search" :loading="tableLoading" :headers="[...headers, { value: 'actions' }]"
          :items="tableItems" class="elevation-1" :hide-default-footer="!showSearch" hover>
          <template v-slot:item="{ item }">
            <tr class="text-no-wrap cursor"
              @click="router.push({ name: 'tender', params: { pid: item.id } })">
              <td v-for="header in headers" :key="header.value">
                <span v-if="header.value === 'created_at'">{{
                  formatDate(item[header.value])
                  }}</span>
                <span v-else-if="header.value === 'char_number'">{{
                  formatThousands(item[header.value])
                  }}</span>
                <span v-else>{{ item[header.value] }}</span>
              </td>
              <td>
                <GoToProject :id="item.id" />
              </td>
            </tr>
          </template>
          <template v-slot:item.actions="{ item }">

          </template>
        </v-data-table>
      </v-col>

    </v-row>
  </v-container>
</template>

<script setup>
import GoToProject from "@/components/main/GoToProject.vue";
import store from "@/store";
import StaticDataService from "@/services/StaticDataService.js";
import MainService from "@/services/MainService";
import { ref, computed, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { formatDate, formatThousands } from "@/helpers";
import { useRefreshUser } from "@/useRefreshUser";

const { refreshUser } = useRefreshUser();

const user = computed(() => store.state.authentication.user);

const router = useRouter();
const route = useRoute();


const tableName = ref("project");

const userId = computed(() => {
  if (route.name === "user-projects") {
    return route.params.uid;
  }
  return store.state.authentication.user?.id;
});

const loading = ref(false);
const tableLoading = ref(false);
const message = ref(null);
const search = ref("");
const tableItems = ref([]);
const languageList = ref([]);
const showWelcome = ref(false);


const showSearch = computed(() => tableItems.value.length > 5);

const headers = computed(() => [
  { value: "name", align: "left", title: "Project name", sortable: true },
  // { value: "project_type", align: "left", title: "Project type" },
  { value: "source_language_id", align: "left", title: "Source language", sortable: true },
  { value: "target_language_id", align: "left", title: "Target language", sortable: true },
  { value: "access_level", align: "left", title: "Sharing status", sortable: true },
  { value: "created_at", align: "left", title: "Creation date", sortable: true },
  { value: "remaining_char_number", align: "left", title: "Untranslated characters", sortable: true },
]);

const refreshProjects = async () => {
  tableLoading.value = true;
  // const payload = (

  //   await MainService.getProjectsWithCount(userId.value).catch(err => {
  //     return { data: [] }
  //   })
  // ).data;

  const payload = [];

  tableItems.value = payload;

  tableLoading.value = false;

  
}

onMounted(async () => {
  refreshProjects();
  languageList.value = (await StaticDataService.index("language")).data;
});


</script>
