<template class="ma-5">
  <div class="d-flex flex-column">
    <div class="d-flex justify-space-between">
      <h1>{{ tableTitle }}</h1>
      <v-dialog v-model="dialog" max-width="1000px">
        <template v-slot:activator="{ props: activatorProps }">
          <v-btn color="primary" class="mb-2" v-bind="activatorProps" @click="startCreateUser()"><v-icon size="small"
              class="pr-2">mdi-plus</v-icon> New
            {{ tableTitle }}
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
                  <v-text-field v-if="
                    header.type === 'string' && showPropertyForEdition(header)
                  " :modelValue="editedItem[header.value]" @update:modelValue="
                    editedItem[header.value] = $event !== '' ? $event : null
                    " :label="header.title"></v-text-field>
                  <v-switch v-if="
                    header.type === 'boolean' &&
                    showPropertyForEdition(header)
                  " v-model="editedItem[header.value]" :label="header.title" color="primary"></v-switch>
                </div>
                <v-switch v-if="!creation" v-model="enablePassword" label="Edit password"></v-switch>
                <v-text-field v-if="enablePassword" v-model="editedItem['password']" label="password*"
                  :append-icon="show ? 'mdi-eye' : 'mdi-eye-off'" :type="show ? 'text' : 'password'"
                  @click:append="show = !show" autocomplete="new-password"></v-text-field>
                <!-- <v-date-picker v-model="editedItem['trial_end']"></v-date-picker> -->
              </slot>
            </v-container>
          </v-card-text>

          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="blue-darken-1" variant="text" @click="close">
              {{ $t("Cancel") }}
            </v-btn>
            <v-btn color="blue-darken-1" variant="text" @click="save">
              {{ $t("Save") }}
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
    <v-dialog v-model="dialogDelete" max-width="1000px">
      <v-card>
        <v-card-title class="text-h5">Are you sure you want to delete this item?</v-card-title>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue-darken-1" variant="text" @click="closeDelete">{{
            $t("Cancel")
          }}</v-btn>
          <v-btn color="blue-darken-1" variant="text" @click="deleteItem">OK</v-btn>
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-dialog v-model="dialogInfo" max-width="1000px">
      <v-card>
        <v-card-title class="text-h5">User information</v-card-title>
        <v-card-text>
          <v-container>
            <div v-if="selectedUser.activeSubscription">
              <h2>{{ selectedUser.activeSubscription.status }}</h2>
              <CancelSubscriptionButton :subscription="selectedUser.activeSubscription" />
              <v-btn color="" variant="text"
                @click="disableSubscription(selectedUser.activeSubscription)">Disable</v-btn>
              <div>
                <label class="mr-2">Periodicity:</label><span>{{ selectedUser.activeSubscription.periodicity }}</span>
              </div>
              <div>
                <label class="mr-2">Plan:</label><span>{{
                  selectedUser.activeSubscription.UsagePlan.name
                }}</span>
              </div>
            </div>
            <div v-else>No active subscription</div>
            <h2 class="my-4">Add subscription</h2>
            <v-select :items="usagePlans" item-title="name" item-value="id" v-model="newSubscription['usage_plan_id']"
              label="Usage plan"></v-select>
            <v-select :items="['month', 'year']" v-model="newSubscription['periodicity']"
              label="periodicity"></v-select>
            <v-text-field :modelValue="newSubscription['current_period_start']" @update:modelValue="
              newSubscription['current_period_start'] =
              $event !== '' ? $event : null
              " label="current_period_start [yyyy-mm-dd]"></v-text-field>

            <v-btn color="blue-darken-1" variant="text" @click="addSubscription()">Add</v-btn>
          </v-container>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="blue-darken-1" variant="text" @click="closeInfo()">OK</v-btn>
          <v-spacer></v-spacer>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <v-card-title>
    </v-card-title>
    <v-text-field v-model="search" label="Search" single-line hide-details></v-text-field>

    <v-data-table :search="search" :footer-props="{ 'items-per-page-text': '' }" :no-data-text="$t('No data available')"
      :headers="displayedHeaders" :items="tableItems" class="elevation-1" :items-per-page="100">
      <template v-slot:[`item.email`]="{ item }">
        <v-btn variant="text" @click="openInfo(item)">{{ item.email }}</v-btn>
        <v-btn density="compact" icon="mdi-clipboard-outline" @click="copyToCliboard(item.email)"></v-btn>
      </template>
      <template v-slot:[`item.hasActiveSubscription`]="{ item }">
        <span :class="{ 'text-green': item.hasActiveSubscription }">{{
          item.hasActiveSubscription
        }}</span>
      </template>
      <template v-slot:[`item.lastVisit`]="{ item }">
        <span>{{
          item.lastVisit ? formatDate(item.lastVisit) : ""
        }}</span>
      </template>
      <template v-slot:[`item.created_at`]="{ item }">
        {{ formatDate(item.created_at) }}
      </template>
      <template v-slot:item.actions="{ item }">
        <v-btn class="ma-2" variant="outlined" :to="{ name: 'user-projects', params: { uid: item.id } }">
          <v-icon size="small"> mdi-arrow-right </v-icon>
        </v-btn>

        <v-icon size="small" class="mr-2" @click="editItem(item)">
          mdi-pencil
        </v-icon>
        <v-icon size="small" @click="askDeleteItem(item)"> mdi-delete </v-icon>
      </template>
    </v-data-table>
    <success-error-modal :dialog="dialogSuccess" :success="success" :successMessage="successMessage"
      :errorMessage="errorMessage" :errorData="errorData" @toggleModal="toggleModal"></success-error-modal>
  </div>
</template>

<script>
import UserService from "@/services/UserService.js";
import StaticDataService from "@/services/StaticDataService.js";
import SuccessErrorModal from "@/components/main/SuccessErrorModal.vue";
import { formatDate, getActiveSubscriptions } from "@/helpers";
import { SubscriptionStatus } from "@/types/enums";
import CancelSubscriptionButton from "@/components/main/CancelSubscriptionButton.vue";

export default {
  components: {
    SuccessErrorModal,
    CancelSubscriptionButton
  },
  data() {
    return {
      search: "",
      usagePlans: [],
      dialog: false,
      editedIndex: -1,
      editedItem: {
        active: "true",
      },
      loading: false,
      errorData: null,
      dialogDelete: false,
      dialogInfo: false,
      tableItems: [],
      enablePassword: true,
      creation: true,
      tableName: "user_account",
      title: "User account",
      primaryKey: "id",
      dialogRights: false,
      selectedUser: {},
      newSubscription: {
        status: SubscriptionStatus.ACTIVE,
      },
      headers: [
        { name: "id", type: "no-modif" },
        { name: "email", type: "string" },
        { name: "active", type: "boolean", hide: true },
        { name: "admin", type: "boolean", hide: true },
        { name: "trial_end", type: "string", hide: true },
        { name: "lastVisit", type: "no-modif" },
        { name: "hasActiveSubscription", type: "no-modif" },
        { name: "created_at", type: "no-modif" },
        { name: "projectNumber", type: "no-modif" },
        { name: "used_translation_quota", type: "no-modif" },
        { name: "translation_quota", type: "string" },
        { name: "email_sent", type: "boolean" },
      ],
      success: false,
      successMessage: {
        en: "User modifications successfully saved !",
        la: "[LAO] User modifications successfully saved !",
      },
      errorMessage: {
        en: "An error has occured while trying to save user modifications",
        la: "[LAO] An error has occured while trying to save user modifications",
      },
      show: false,
      dialogSuccess: false,
      userProvinceData: null,
      allTrue: false,
    };
  },
  props: {
    addable: {
      type: Boolean,
      default() {
        return true;
      },
    },
    editable: {
      type: Boolean,
      default() {
        return true;
      },
    },
    deletable: {
      type: Boolean,
      default() {
        return true;
      },
    },
  },
  computed: {
    internalHeaders() {
      const headers = this.headers.map((header) => ({
        sortable: true,
        align: "left",
        value: header.name,
        title: header.name.replace(/_/g, " "),
        type: header.type,
        hide: header.hide
      }));
      headers.push({ value: "actions", width: "300px" });
      return headers;
    },
    displayedHeaders() {
      return this.internalHeaders.filter(h => !h.hide)
    },
    formTitle() {
      if (this.editedIndex === -1) {
        this.addTitle;
      } else {
        return `${this.editTitle}: ${this.tableItems[this.editedIndex].email}`;
      }
      return this.editedIndex === -1 ? this.addTitle : this.editTitle;
    },
    addTitle() {
      return `${this.$t("Add")} ${this.tableTitle}`;
    },
    editTitle() {
      return `${this.$t("Edit")} ${this.tableTitle}`;
    },
    tableTitle() {
      return this.$t(this.title);
    },
  },
  async mounted() {
    this.tableItems = (await UserService.index(this.tableName)).data.map(
      (x) => ({
        ...x,
        projectNumber: x.Projects.length,
        lastVisit: x.AuditTrails.length > 0 ? x.AuditTrails[0].time : null,
        hasActiveSubscription: getActiveSubscriptions(x.Subscriptions).length > 0,
        activeSubscription: x.Subscriptions.find(
          (x) => x.status === SubscriptionStatus.ACTIVE
        ),
      })
    );

    this.usagePlans = (await StaticDataService.index("usage_plan")).data;
  },
  methods: {
    async copyToCliboard(text) {
      try {
        await navigator.clipboard.writeText(text);
      } catch (error) {
        console.log(error)
      }

    },
    formatDate,
    openInfo(item) {
      this.selectedUser = item;
      this.newSubscription.user_account_id = item.id;
      this.dialogInfo = true;
    },
    closeInfo() {
      this.selectedUser = {};
      this.newSubscription.user_account_id = null;
      this.dialogInfo = false;
    },
    startCreateUser() {
      this.creation = true;
      this.editedItem = {
        active: true,
        email: "",
        admin: false,
        trial_end: null,
        password: "",
      };
    },
    editItem(item) {
      this.editedIndex = this.tableItems.indexOf(item);
      this.editedItem = Object.assign({}, item);
      this.enablePassword = false;
      this.creation = false;
      this.dialog = true;
    },
    askDeleteItem(item) {
      this.editedIndex = this.tableItems.indexOf(item);
      this.editedItem = Object.assign({}, item);
      this.dialogDelete = true;
    },

    async deleteItem() {
      try {
        await UserService.delete(this.editedItem[this.primaryKey]);
        this.tableItems.splice(this.editedIndex, 1);
        this.close();
      } catch (err) {
        console.log(err);
      }
    },
    async addSubscription() {
      await StaticDataService.add("subscription", this.newSubscription);
      this.closeInfo();
    },
    async disableSubscription(subscription) {
      await StaticDataService.update("subscription", subscription.id, {
        status: SubscriptionStatus.INACTIVE,
      });
      this.closeInfo();
    },
    close() {
      this.enablePassword = true;
      this.creation = true;
      this.dialog = false;
      this.dialogDelete = false;
      this.dialogRights = false;
      this.loading = false;
      this.errorData = "";
    },
    closeDelete() {
      this.dialogDelete = false;
    },
    showPropertyForEdition(header) {
      if (header.value === "password" && !this.enablePassword) {
        return false;
      }
      return true;
    },
    async save() {
      try {
        let addedItem;
        this.loading = true;
        if (this.editedIndex > -1) {
          await UserService.update(this.editedItem);
          Object.assign(this.tableItems[this.editedIndex], this.editedItem);
        } else {
          const currentDate = new Date();
          this.editedItem.updated_at = currentDate;
          addedItem = (await UserService.register(this.editedItem)).data;
          this.tableItems.push(addedItem);
        }
        this.close();
        this.success = true;
        this.errorData = "";
        this.dialogSuccess = true;
      } catch (err) {
        this.success = false;
        this.dialogSuccess = true;
        this.loading = false;
        this.errorData =
          err.response.data.details != null
            ? err.response.data.details.errors.map((e) => e.message)
            : "Error saving element.";
      }
    },
    toggleModal() {
      if (this.dialogSuccess) {
        this.dialogSuccess = false;
      }
    },
    next() {
      this.dialog = false;
      this.dialogRights = true;
    },
  },
};
</script>
