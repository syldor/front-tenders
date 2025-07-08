<template>
  <v-btn :loading="cancelLoading" variant="text" @click="cancelSubscription(subscription)"
  v-if="subscription.status === SubscriptionStatus.ACTIVE">Cancel this subscription</v-btn>
</template>

<script setup lang="ts">
import { ref, watch, computed, onMounted } from "vue";
import MainService from "@/services/MainService";
import { useRefreshUser } from "@/useRefreshUser";

import type { Subscription } from "@/types";

import { SubscriptionStatus } from "@/types/enums";

const props = defineProps<{
  subscription: Subscription;
}>();


const cancelLoading = ref(false);
const { refreshUser } = useRefreshUser();

const cancelSubscription = async (sub: Subscription) => {
  cancelLoading.value = true;
  await MainService.cancelSubscription({
    stripe_subscription_id: sub.stripe_subscription_id,
    id: sub.id,
  });
  await refreshUser();
  cancelLoading.value = false;
};
</script>