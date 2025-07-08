<template>
  <v-container>
    <v-row>
      <v-col>
        
        <AlertFreeTrial />
        <div class="d-flex flex-column align-center">
          <h1 class="ma-2">Subscription</h1>
          <h2 class="ma-2">(one-click cancellation)</h2>
          <div v-for="sub in currentSubscriptions" :key="sub.id"
            class="d-flex justify-space-between ma-2 width-100 flex-wrap">
            <BaseMetric label="Plan">{{
              capitalizeFirst(sub.UsagePlan.name)
            }}
              <CancelSubscriptionButton :subscription="sub" />

            </BaseMetric>
            <BaseMetric label="Periodicity">{{
              capitalizeFirst(sub.periodicity)
            }}</BaseMetric>
            <BaseMetric label="Period end">{{
              formatDate(getEndPeriod(sub))
            }}</BaseMetric>
            <BaseMetric label="Status">
              {{ capitalizeFirst(sub.status) }}
              <v-btn variant="text" size="x-small" :loading="true" v-if="checkLoading"></v-btn>
              <p>{{ checkMessage }}</p>
              <p class="text-body-1" v-if="sub.status === SubscriptionStatus.ACTIVE">This subscription will be
                automatically renewed on {{ formatDate(getEndPeriod(sub)) }}</p>
              <p class="text-body-1" v-if="sub.status === SubscriptionStatus.CANCELED">Renewal for this subscription is
                canceled.</p>
            </BaseMetric>

            <BaseMetric label="">
              <div class="text-body-1" v-if="isValidSubscription(sub)">Valid until {{ formatDate(getEndPeriod(sub)) }}
              </div>
            </BaseMetric>
          </div>
        </div>
        <PricingPage :active-subscriptions="activeSubscriptions" />
        <QuotaBuyer :projects="projects" :user="store.state.authentication.user" v-if="store.state.authentication.user && projects" :active-subscriptions="activeSubscriptions"/>
        <div class="d-flex flex-column align-center" v-if="invoices.length">
          <h1 class="ma-2">Invoices</h1>

          <div class="ma-2 d-flex flex-column quota-table width-100">
            <table>
              <tbody>
                <tr>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Currency</th>
                  <th></th>
                </tr>
                <tr v-for="invoice in invoices" :key="invoice.id">
                  <td>{{ formatDate(invoice.period_end) }}</td>
                  <td>{{ invoice.amount_due }}</td>
                  <td>{{ invoice.currency }}</td>
                  <td><v-btn class="ma-2" variant="outlined" :href="invoice.invoice_pdf">
                      PDF <v-icon>mdi-download</v-icon>
                    </v-btn></td>

                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, watch, computed, onMounted } from "vue";
import { SubscriptionStatus } from "@/types/enums";
import type { Project } from "@/types";
import PricingPage from "@/components/account/PricingPage.vue";
import QuotaBuyer from "@/components/account/QuotaBuyer.vue";
import {
  getEndPeriod,
  formatDate,
  getCurrentSubscriptions,
} from "@/helpers";
import MainService from "@/services/MainService";
import { useRefreshUser } from "@/useRefreshUser";
import { CONTACT_INFO, getActiveSubscriptions } from "@/helpers";
import BaseMetric from "@/components/main/BaseMetric.vue";
import CancelSubscriptionButton from "@/components/main/CancelSubscriptionButton.vue";
import { capitalizeFirst, isValidSubscription } from "@/helpers";
import AlertFreeTrial from "@/components/main/AlertFreeTrial.vue";

import store from "@/store";

const { refreshUser } = useRefreshUser();

const checkInterval = ref<number | null>(null);
const checkLoading = ref(false);
const checkNumber = ref(0);
const checkMessage = ref("");

const projects = ref<Project[]>();

const currentSubscriptions = computed(() => {
  return getCurrentSubscriptions(
    store.state.authentication.user?.Subscriptions
  );
});

const invoices = computed(() => {
  return store.state.authentication.user?.Invoices ?? []
});

const activeSubscriptions = computed(() => {
  return getActiveSubscriptions(currentSubscriptions.value)
});

onMounted(async () => {
  await refreshUser();
  if (store.state.authentication.user) {
    projects.value = (
      await MainService.getProjectsWithCount(store.state.authentication.user?.id)
    ).data;
  }

});

watch(
  currentSubscriptions,
  () => {
    if (currentSubscriptions.value.length > 0) {
      if (
        currentSubscriptions.value[0].status === SubscriptionStatus.IN_RENEWAL
      ) {
        checkLoading.value = true;
        checkInterval.value = window.setInterval(refreshUser, 5000);
        checkNumber.value = checkNumber.value + 1;
        if (checkNumber.value >= 10) {
          checkLoading.value = false;
          checkMessage.value = `Renewal seems to encounter difficulties, please contact us at ${CONTACT_INFO}`;
        }
      } else {
        checkLoading.value = false;
        checkNumber.value = 0;
      }
    }
  },
  { immediate: true, deep: true }
);

</script>
