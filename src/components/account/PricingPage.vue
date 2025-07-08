<template>
  <div class="d-flex justify-space-between">
    <div></div>
    <div class="mx-2">
      <v-switch v-model="period" false-value="month" true-value="year">
        <template v-slot:prepend :class="{ 'font-faded': true }"
          >Monthly</template
        >
        <template v-slot:append>Yearly</template>
      </v-switch>
    </div>
  </div>
  <div class="d-flex justify-center" :class="{ 'flex-column': mobileView }">
    <div
      v-for="usage_plan in usage_plans"
      :key="usage_plan.id"
      class="d-flex flex-column ma-2 pa-4 subscription-card justify-space-between"
      :class="{ 'subscribed-card': isCurrentUsagePlan(usage_plan) }"
    >
      <div class="d-flex flex-column">
        <div class="d-flex justify-space-between mb-2">
          <div>{{ usage_plan.name }}</div>
        </div>
        <div>
          <span class="price text-h3"
            >${{
              usage_plan.PlanPricings.find((x) => x.periodicity === period)
                ?.price
            }}</span
          >
          <span class="period font-faded">/{{ period }}</span>
        </div>
        <div class="font-faded my-4">
          {{ usage_plan.description }}
        </div>
        <div class="my-4">
          <div class="d-flex">
            <v-icon color="primary" class="mr-2">mdi-check</v-icon>
            <div class="feature">{{ usage_plan.description }}</div>
          </div>
          <div class="d-flex">
            <v-icon color="primary" class="mr-2">mdi-check</v-icon>
            <div class="feature">Automatic translation</div>
          </div>
          <div class="d-flex">
            <v-icon color="primary" class="mr-2">mdi-check</v-icon>
            <div class="feature">100+ Language support</div>
          </div>
          <div class="d-flex">
            <v-icon color="primary" class="mr-2">mdi-check</v-icon>
            <div class="feature">
              {{ formatNumber(usage_plan.initial_translation_quota) }}
              characters translation
            </div>
          </div>
        </div>
      </div>
      <div v-if="!readOnly">
        <v-btn
          :loading="usage_plan.loading"
          class="ma-2"
          @click="createCheckoutSession(usage_plan)"
          color="primary"
          type="submit"
          block
          v-if="activeSubscriptions.length == 0"
        >
          Select
        </v-btn>
        <v-btn
          :loading="usage_plan.loading"
          class="ma-2"
          @click="
            upgradeSubscription(activeSubscriptions[0], usage_plan, period)
          "
          color="primary"
          type="submit"
          block
          v-else-if="
            activeSubscriptions[0].UsagePlan.id === usage_plan.id &&
            activeSubscriptions[0].periodicity !== period
          "
        >
          Switch to {{ period }}
        </v-btn>
        <v-btn
          :loading="usage_plan.loading"
          class="ma-2"
          disabled
          color="primary"
          type="submit"
          block
          v-else-if="isCurrentUsagePlan(usage_plan)"
        >
          Current plan
        </v-btn>
        <v-btn
          :loading="usage_plan.loading"
          class="ma-2"
          @click="
            upgradeSubscription(activeSubscriptions[0], usage_plan, period)
          "
          color="primary"
          type="submit"
          block
          v-else-if="isDowngradeUsagePlan(usage_plan)"
        >
          Downgrade
        </v-btn>
        <v-btn
          :loading="usage_plan.loading"
          class="ma-2"
          @click="
            upgradeSubscription(activeSubscriptions[0], usage_plan, period)
          "
          color="primary"
          type="submit"
          block
          v-else
        >
          Upgrade
        </v-btn>
        <!-- <v-btn v-if="!currentSubscription || currentSubscription.PlanPricing.usage_plan_id != usage_plan.id"
                    @click="createCheckoutSession(usage_plan.id, period)"
                    color="primary" type="submit" block>
                    Select
                </v-btn>
                <v-btn
                    v-else-if="currentSubscription.PlanPricing.usage_plan_id === usage_plan.id && currentSubscription.PlanPricing.periodicity !== period"
                    color="primary" type="submit" block>
                    Current plan: switch to {{ period }}
                </v-btn>
                <v-btn v-else :disabled="currentSubscription.PlanPricing.usage_plan_id === usage_plan.id"
                    color="primary" type="submit" block>
                    Current plan
                </v-btn> -->
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from "vue";
import MainService from "@/services/MainService";
import store from "@/store";
import { useWindow } from "@/useWindow";
import { useRefreshUser } from "@/useRefreshUser";
import { formatNumber } from "@/helpers";
const { refreshUser } = useRefreshUser();

const props = defineProps({
  readOnly: { type: Boolean },
  activeSubscriptions: { type: Array },
});

const { mobileView } = useWindow(1235);

const usage_plans = ref([]);
const period = ref("month");

onMounted(async () => {
  usage_plans.value = (await MainService.indexUsagePlans()).data
    .map((x) => ({
      ...x,
      loading: false,
    }))
    .sort((a, b) => a.plan_level - b.plan_level);
});

const upgradeSubscription = async (sub, usage_plan, period) => {
  usage_plan.loading = true;
  const plan_pricing = usage_plan.PlanPricings.find(
    (x) => x.periodicity === period
  );
  if (plan_pricing) {
    const res = (
      await MainService.upgradeSubscription({
        id: sub.id,
        new_plan_pricing_id: plan_pricing.id,
        is_downgrade: isDowngradeUsagePlan(usage_plan),
      })
    ).data;
  }
  usage_plan.loading = false;
  refreshUser();
};

const isCurrentUsagePlan = (usage_plan) => {
  if (props.readOnly) {
    return false;
  } else if (props.activeSubscriptions.length === 0) {
    return false;
  }
  return (
    props.activeSubscriptions[0].UsagePlan.id === usage_plan.id &&
    props.activeSubscriptions[0].periodicity === period.value
  );
};

const isDowngradeUsagePlan = (usage_plan) => {
  if (props.readOnly) {
    return false;
  } else if (props.activeSubscriptions.length === 0) {
    return false;
  }
  return (
    props.activeSubscriptions[0].UsagePlan.plan_level > usage_plan.plan_level
  );
};

const createCheckoutSession = async (usage_plan) => {
  const plan_pricing = usage_plan.PlanPricings.find(
    (x) => x.periodicity === period.value
  );
  if (plan_pricing) {
    const res = (
      await MainService.createCheckoutSession({
        user_id: store.state.authentication.user.id,
        plan_pricing_id: plan_pricing.id,
      })
    ).data;
    window.open(res.url);
  }
};

watch(
  props.activeSubscriptions,
  () => {
    if (props.readOnly) {
      period.value = "month";
    } else if (props.activeSubscriptions.length === 0) {
      period.value = "year";
    } else {
      period.value = props.activeSubscriptions[0].periodicity;
    }
  },
  { immediate: true }
);
</script>

<style>
.subscription-card {
  border: solid 2px #eff3f9;
  border-radius: 15px;
}

.font-faded {
  font-weight: 400;
  color: #606f7b;
}

.subscribed-card {
  border: solid 2px #3467d4;
}
</style>
