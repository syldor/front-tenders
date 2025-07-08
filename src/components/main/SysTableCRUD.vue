<template>
  <v-container>
    <v-row>
      <v-col>
        <div class="d-flex justify-space-between">
          <h1>{{ tableTitle }}</h1>
          <v-dialog v-model="dialog" max-width="500px">
            <template v-slot:activator="{ props }">
              <v-btn
                color="primary"
                class="mb-2"
                v-bind="props"
                @click="editedIndex = -1"
                ><v-icon size="small" class="pr-2">mdi-plus</v-icon> New
                {{ tableTitle.toLocaleLowerCase() }}
              </v-btn>
            </template>
            <v-card>
              <v-card-title>
                <span class="text-h5">{{ formTitle }}</span>
              </v-card-title>

              <v-card-text>
                <v-container>
                  <slot name="edition" v-bind:editedItem="editedItem">
                    <div v-for="header in internalHeaders" :key="header.value">
                      <v-text-field
                        v-if="
                          header.type === 'string' &&
                          showPropertyForEdition(header)
                        "
                        v-model="editedItem[header.value]"
                        :label="capitalizeFirst(header.title)"
                      ></v-text-field>
                      <v-text-field
                        v-if="
                          header.type === 'number' &&
                          showPropertyForEdition(header)
                        "
                        v-model="editedItem[header.value]"
                        type="number"
                        :label="capitalizeFirst(header.title)"
                      ></v-text-field>
                      <v-switch
                        v-if="
                          header.type === 'boolean' &&
                          showPropertyForEdition(header)
                        "
                        v-model="editedItem[header.value]"
                        color="primary"
                        :label="`${capitalizeFirst(header.title)}: ${editedItem[header.value]}`"
                      ></v-switch>
                    </div>
                    <v-autocomplete
                      v-for="p in parentTables"
                      :key="p.name"
                      :items="parentLists[p.name]"
                      :item-title="p.label"
                      :item-value="p.primaryKey"
                      v-model="editedItem[p.column]"
                      :label="capitalizeFirst(p.name)"
                    ></v-autocomplete>
                  </slot>
                </v-container>
              </v-card-text>

              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="blue-darken-1" variant="text" @click="close">
                  Cancel
                </v-btn>
                <v-btn color="blue-darken-1" variant="text" @click="save">
                  Save
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-dialog>
        </div>
        <v-dialog v-model="dialogDelete" max-width="500px">
          <v-card>
            <v-card-title class="text-h5"
              >Are you sure you want to delete this item?</v-card-title
            >
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn color="blue-darken-1" variant="text" @click="closeDelete"
                >Cancel</v-btn
              >
              <v-btn color="blue-darken-1" variant="text" @click="deleteItem"
                >OK</v-btn
              >
              <v-spacer></v-spacer>
            </v-card-actions>
          </v-card>
        </v-dialog>
        <v-data-table
          :loading="tableLoading"
          :headers="internalHeaders"
          :items="tableItems"
          class="elevation-1"
        >
          <template v-slot:item.actions="{ item }">
            <slot name="crud-actions" v-bind="{ item }"> </slot>
            <v-icon class="mr-2" @click="editItem(item)"> mdi-pencil </v-icon>
            <v-icon @click="askDeleteItem(item)"> mdi-delete </v-icon>
          </template>
        </v-data-table>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import StaticDataService from "@/services/StaticDataService.js";
import { ref, computed, watch, onMounted } from "vue";
// import { useI18n } from "vue-i18n";
// const { t } = useI18n();

const search = ref("");
const dialog = ref(false);
const editedIndex = ref(1);
const editedItem = ref({});
const loading = ref(false);
const tableLoading = ref(false);
const message = ref(null);
const dialogDelete = ref(false);
const tableItems = ref([]);
const parentLists = ref({});

const capitalizeFirst = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const internalHeaders = computed(() => {
  const headers = props.headers.map((header) => ({
    sortable: true,
    align: "left",
    value: header.name,
    title: header.name,
    type: header.type,
  }));
  headers.push({ value: "actions" });
  return headers;
});

const addTitle = computed(() => {
  return `Add ${tableTitle.value.toLocaleLowerCase()}`;
});

const editTitle = computed(() => {
  return `Edit ${tableTitle.value.toLocaleLowerCase()}`;
});

const formTitle = computed(() => {
  return editedIndex.value === -1 ? addTitle.value : editTitle.value;
});

const tableTitle = computed(() => {
  return props.title;
});

const props = defineProps({
  headers: Array,
  primaryKey: String,
  editedItemHeaders: Array,
  title: String,
  parentTables: {
    type: Array,
    default() {
      return [];
    },
  },
  additionalObject: {
    type: Object,
    default() {
      return {};
    },
  },
  paginate: {
    type: Boolean,
    default() {
      return false;
    },
  },
  tableName: String,
});

watch(dialog, (val) => {
  val || close();
});

onMounted(async () => {
  tableLoading.value = true;
  const payload = (
    await StaticDataService.getFiltered(props.tableName, props.additionalObject)
  ).data;

  tableItems.value = payload == "" ? [] : payload;

  props.parentTables.forEach(async (p) => {
    parentLists.value[p.name] = (await StaticDataService.index(p.name)).data;
  });
  tableLoading.value = false;
});

const editItem = (item) => {
  editedIndex.value = tableItems.value.indexOf(item);
  editedItem.value = Object.assign({}, item);
  dialog.value = true;
};

const askDeleteItem = (item) => {
  editedIndex.value = tableItems.value.indexOf(item);
  editedItem.value = Object.assign({}, item);
  dialogDelete.value = true;
};

const deleteItem = async () => {
  try {
    await StaticDataService.delete(
      props.tableName,
      editedItem.value[props.primaryKey]
    );
    tableItems.value.splice(editedIndex.value, 1);
    close();
  } catch (err) {
    console.log(err);
  }
};

const close = () => {
  dialog.value = false;
  dialogDelete.value = false;
  loading.value = false;
  message.value = "";
  setTimeout(() => {
    editedItem.value = {};
    editedIndex.value = -1;
  }, 300);
};
const closeDelete = () => {
  dialogDelete.value = false;
};
const showPropertyForEdition = (header) => {
  if (header.value === "actions") {
    return false;
  }
  if (header.value === "parent") {
    return false;
  }
  if (header.value === "id") {
    return false;
  }
  return true;
};
const save = async () => {
  try {
    loading.value = true;
    const payload = {
      ...editedItem.value,
      ...props.additionalObject,
    };
    if (editedIndex.value > -1) {
      await StaticDataService.update(
        props.tableName,
        payload[props.primaryKey],
        payload
      );
      Object.assign(tableItems.value[editedIndex.value], payload);
    } else {
      const addedItem = (await StaticDataService.add(props.tableName, payload))
        .data;
      tableItems.value.push(addedItem);
    }
    close();
  } catch (err) {
    console.log(err);
    loading.value = false;
    message.value =
      err.response.data.details != null
        ? err.response.data.details.errors.map((e) => e.message)
        : "Error saving element.";
  }
};
</script>
