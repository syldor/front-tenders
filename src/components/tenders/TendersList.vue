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
          <template v-for="header in nonSlotHeaders" v-slot:[`item.${header.value}`]="{ item }">
            <span>{{ item[header.value] }}</span>
          </template>
          <template v-slot:[`item.title`]="{ item }">
            <a :href="item.link" >{{ item["title"] }}</a>
          </template>
          <template v-slot:[`item.deadline`]="{ item }">
            <span >{{
                  formatDate(item["deadline"])
                  }}</span>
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
  { value: "title", align: "left", title: "Title", sortable: true, slot: true },
  { value: "category", align: "left", title: "Category", sortable: true },
  { value: "client", align: "left", title: "Client", sortable: true },
  { value: "deadline", align: "left", title: "Deadline", sortable: true, slot: true },
  { value: "organization_code", align: "left", title: "Source", sortable: true },
]);


const nonSlotHeaders = computed(() => headers.value.filter(x => !(x.slot === true)))

const refreshProjects = async () => {
  tableLoading.value = true;
  const payload = (

    await MainService.index().catch(err => {
      return { data: [] }
    })
  ).data;


  tableItems.value = payload;

  tableLoading.value = false;

  
}

onMounted(async () => {
  refreshProjects();
});


</script>
