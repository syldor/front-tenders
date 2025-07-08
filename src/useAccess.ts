import { computed } from "vue";
import type { ComputedRef } from "vue";
import type { Subscription, User } from "@/types";
import { getActiveSubscriptions } from "@/helpers";

export function useAccess(user: ComputedRef<User | null>) {
  const hasReachedMaxNumberOfProjects = computed(() => {
    // not authenticated
    if (!user.value) {
      return true;
    }

    const numberActiveProjects = user.value.Projects.length;

    const subscriptions: Subscription[] = user.value.Subscriptions;
    const activeSubscriptions = getActiveSubscriptions(subscriptions);

    // has reached max number for its subscription

    // user has an unlimited subscription
    if (activeSubscriptions.some((x) => !x.UsagePlan.available_projects)) {
      return false;
    }

    // user has a subscription with available projects
    if (
      activeSubscriptions.some(
        (x) => numberActiveProjects < x.UsagePlan.available_projects
      )
    ) {
      return false;
    }

    // is trial and has no projects
    if (numberActiveProjects < 1) {
      return false;
    }

    return true;
  });

  const userHasSubscription = computed(() => {
    if (!user.value) {
      return false;
    }
    const subscriptions: Subscription[] = user.value.Subscriptions;

    const activeSubscriptions = getActiveSubscriptions(subscriptions);

    return activeSubscriptions.length > 0;
  });

  const userIsTrial = computed(() => {
    return !userHasSubscription.value;
  });

  const userHasTranslationQuotas = computed(() => {
    if (!user.value) {
      return false;
    }
    return Number(user.value.translation_quota) > 0;
  });

  return {
    hasReachedMaxNumberOfProjects,
    userIsTrial,
    userHasTranslationQuotas,
  };
}
