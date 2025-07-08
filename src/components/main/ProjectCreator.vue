<template>

  <div class="d-flex align-center justify-space-around flex-1 pa-4 project-creator">
    <v-progress-circular v-if="uploadLoading" color="primary" indeterminate :size="80" :width="7"></v-progress-circular>
    <div class="d-flex flex-column flex-1" v-else>
      <v-alert  v-if="hasReachedMaxNumberOfProjects && !userIsTrial" density="compact" type="info" variant="outlined">
      You've reached maximum number of projects, upgrade to get unlimited. <router-link :to="{ name: 'subscription' }" class=" mr-2">Manage subscriptions</router-link>
    </v-alert>
      <div class="d-flex align-center flex-1 mt-4">
        <UploadIDML @fileReady="setFormData" :disabled="globalDisabled"/>
        <div class="d-flex flex-column flex-1">
          <div class="d-flex">
            <v-autocomplete class="mr-2" :items="languageList" item-title="name" item-value="id"
            :disabled="globalDisabled"
              v-model="newProject['source_language_id']" label="Source language" variant="outlined"></v-autocomplete>

            <v-autocomplete class="ml-2" :items="languageList" item-title="name" item-value="id"
              v-model="newProject['target_language_id']" label="Target language" variant="outlined"
              :disabled="globalDisabled"
              @update:modelValue="setTargetLangName"></v-autocomplete>
          </div>
          <v-text-field v-model="newProject['name']" label="Name" variant="outlined" :disabled="globalDisabled"></v-text-field>

          <ButtonDisabledWithTooltip :conditions="conditions">
            <template #default="slotProps">
              <v-btn class="ma-2" color="primary" variant="outlined" @click="createProject"
                :disabled="slotProps.disabled" :loading="uploadLoading">
                <v-icon color="primary" class="mr-2"> mdi-plus </v-icon>
                Upload and start
              </v-btn>
            </template>
          </ButtonDisabledWithTooltip>
        </div>
      </div>

    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { useAccess } from "@/useAccess";

import { useRouter } from "vue-router";
import { PROJECT_TYPE } from "@/types/enums";

import type { Language, Disability } from '@/types';
import UploadIDML from "@/components/main/UploadIDML.vue";
import ButtonDisabledWithTooltip from "@/components/main/ButtonDisabledWithTooltip.vue";
import MainService from "@/services/MainService";
import store from "@/store";

const router = useRouter();

const props = defineProps<{
  languageList: Language[];
  userId: number;
  disabled: boolean;
}>();

const newProject = ref({
  project_type: PROJECT_TYPE.TRANSLATION,
  name: "",
  source_language_id: null,
  target_language_id: null,
})

const {
  userIsTrial,
  hasReachedMaxNumberOfProjects,
} = useAccess(computed(() => store.state.authentication.user));


const formData = ref(new FormData());
const previousTargetLanguageID = ref<string | null>(null);
const fileNotProperlyLoaded = ref(true);
const uploadLoading = ref(false);
const fileName = ref('');

const setTargetLangName = (targetLangId: string | null) => {
  if (previousTargetLanguageID.value) {
    const baseName = newProject.value.name.replace(`-${previousTargetLanguageID.value}`, '');
    newProject.value.name = `${baseName}-${targetLangId}`
  }
  else {
    newProject.value.name = `${newProject.value.name}-${targetLangId}`
  }
  previousTargetLanguageID.value = targetLangId;
}



const setFormData = async (file: File | null) => {
  if (file == null) {
    fileNotProperlyLoaded.value = true;
    formData.value.delete("file");
    fileName.value = '';
  }
  else {
    fileNotProperlyLoaded.value = false;
    formData.value.delete("file");
    formData.value.append("file", file);
    const fileEntry = formData.value.get("file");
    fileName.value = fileEntry instanceof File ? fileEntry.name.replace(".idml", "") : "";  }
    setNameAfterFileUpload();
}

const setNameAfterFileUpload = () => {
  if (!newProject.value['target_language_id']) {
    newProject.value.name = `${fileName.value}`
  }
  else {
    newProject.value.name = `${fileName.value}-${newProject.value['target_language_id']}`
  }
}

const createProject = async () => {
  uploadLoading.value = true;
  const metadata = JSON.stringify({
    ...newProject.value,
    user_account_id: props.userId
  })

  formData.value.append('metadata', metadata);

  const payload = (await MainService.newProject(formData.value)).data;
  router.push({
    name: "project-translation",
    params: { pid: payload.pid },
  });
}

const sourceLangNotSet = computed(() => {
  return newProject.value.source_language_id == null;
});

const targetNotSet = computed(() => {
  return newProject.value.target_language_id == null;
});

const globalDisabled = computed(() => {
  return props.disabled;
});

const conditions = computed<Disability[]>(() => {
  return [{
    condition: globalDisabled,
    text: "You have reached the maximum number of projects"
  },{
    condition: fileNotProperlyLoaded,
    text: "Load a file before starting"
  }, {
    condition: sourceLangNotSet,
    text: "Select a source language"
  }, {
    condition: targetNotSet,
    text: "Select a target language"
  }]
})

</script>

<style scoped>
.project-creator {
  border: 1px solid #e0e0e0;
  min-height: 280px;
}
</style>
