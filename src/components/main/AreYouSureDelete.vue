<template>
  <span @click.stop="askDeleteItem()" class="cursor">
    <v-dialog v-model="dialogDelete" max-width="1000px">
      <v-card class="pa-4">
        <v-card-title class="text-h5">Are you sure you want to delete this {{ props.title }}?</v-card-title>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue-darken-1" variant="text" @click="closeDelete">Cancel</v-btn>
          <v-btn color="blue-darken-1" variant="text" @click="deleteItem">Delete</v-btn>
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <slot></slot>
  </span>
</template>


<script setup lang="ts">
import { ref } from "vue";
import StaticDataService from "@/services/StaticDataService";

const emit = defineEmits(['itemDeleted']);

const props =withDefaults(defineProps<{
  tableName: string;
  item: {
    id: string;
  };
  title?: string;
}>(), {
  title: 'item'
});

const dialogDelete = ref(false);

const askDeleteItem = () => {
  dialogDelete.value = true;
};

const closeDelete = () => {
  dialogDelete.value = false;
};

const deleteItem = async () => {
  try {
    await StaticDataService.delete(props.tableName, props.item.id);
    closeDelete();
    emit('itemDeleted');
  } catch (err) {
    console.log(err);
  }
};


</script>