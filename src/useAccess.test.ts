import { useAccess } from "./useAccess";
import { test, expect, describe } from "vitest";
import { computed } from "vue";
import type { User } from "@/types";
import { SubscriptionStatus } from "@/types/enums";


const generateSubscription = (
) => ({
  id: 8,
  user_account_id: 22,
  usage_plan_id: 2,
  status: SubscriptionStatus.ACTIVE,
  periodicity: "year",
  current_period_start: "2024-08-15T11:08:40.000Z",
  canceled_at: null,
  stripe_subscription_id: "sub_1Po1YtJTTBWVvsrqM85cf5Zo",
  stripe_customer_id: "cus_QfMHcvGLRCiWyf",
  stripe_product_id: "prod_PopHlyTphhiBm6",
  stripe_price_id: "price_1OzBd4JTTBWVvsrqLRJi2cwI",
  stripe_item_id: "si_QfMH43ASKq7x5r",
  stripe_customer_email: "email@example.com",
  UsagePlan: {
    id: 2,
    name: "Duo",
    description: "Up to two projects",
    stripe_id: "prod_PopHlyTphhiBm6",
    available_projects: 2,
    plan_level: 2,
    initial_translation_quota: 100000,
  },
})

const generateUserWithSubscription = (
  status: SubscriptionStatus,
  trial_end: string
): User => {
  return {
    id: 22,
    email: "email@example.com",
    admin: false,
    translation_quota: 146565,
    active: true,
    trial_end: trial_end,
    created_at: "2024-08-15T01:34:47.621Z",
    Invoices: [],
    Subscriptions: [
      {
        ...generateSubscription(),
        status
      }
    ],
    Projects: [
      {
        id: "9f53663c-936d-4ab9-b556-e7e439b988b8",
      },
    ],
  };
};

const generateUserWithoutSubscription = (trial_end: string | null): User => {
  return {
    id: 22,
    email: "email@example.com",
    admin: false,
    translation_quota: 146565,
    active: true,
    trial_end: trial_end,
    created_at: "2024-08-15T01:34:47.621Z",
    Invoices: [],
    Subscriptions: [],
    Projects: [
      {
        id: "9f53663c-936d-4ab9-b556-e7e439b988b8",
      },
    ],
  };
};

describe("useAccess", () => {
  test("userWithActiveSubscriptionAndNoTrial", () => {
    const {
      hasReachedMaxNumberOfProjects,
      userIsTrial,
      userHasTranslationQuotas,
    } = useAccess(
      computed(() =>
        generateUserWithSubscription(SubscriptionStatus.ACTIVE, "2020-02-02")
      )
    );

    expect(hasReachedMaxNumberOfProjects.value).toBe(false);
    expect(userIsTrial.value).toBe(false); // user has active subscription so trial is false

    expect(userHasTranslationQuotas.value).toBe(true);
  });


  test("userWithActiveSubscriptionAndTrial", () => {
    const {
      hasReachedMaxNumberOfProjects,
      userIsTrial,
      userHasTranslationQuotas,
    } = useAccess(
      computed(() =>
        generateUserWithSubscription(SubscriptionStatus.ACTIVE, "2030-02-02")
      )
    );

    expect(hasReachedMaxNumberOfProjects.value).toBe(false);
    expect(userIsTrial.value).toBe(false); // user has active subscription so trial is false

    expect(userHasTranslationQuotas.value).toBe(true);
  });

  test("userWithNonActiveSubscription", () => {
    const {
      hasReachedMaxNumberOfProjects,
      userIsTrial,
    } = useAccess(
      computed(() =>
        generateUserWithSubscription(
          SubscriptionStatus.PAYMENT_PENDING,
          "2022-01-01"
        )
      )
    );

    expect(hasReachedMaxNumberOfProjects.value).toBe(true);
    expect(userIsTrial.value).toBe(true);
  });

  test(" userWithNonActiveSubscriptionButTrial", () => {
    const {
      hasReachedMaxNumberOfProjects,
      userIsTrial,
    } = useAccess(
      computed(() =>
        generateUserWithSubscription(
          SubscriptionStatus.PAYMENT_PENDING,
          "2030-01-01"
        )
      )
    );

    expect(hasReachedMaxNumberOfProjects.value).toBe(true);
    expect(userIsTrial.value).toBe(true);
  });

  test(" userWithoutSubscriptionOrTrial", () => {
    const {
      hasReachedMaxNumberOfProjects,
      userIsTrial,
    } = useAccess(
      computed(() => generateUserWithoutSubscription("2022-02-02"))
    );

    expect(hasReachedMaxNumberOfProjects.value).toBe(true);
    expect(userIsTrial.value).toBe(true);
  });

  test("userIsTrial", () => {
    const {
      hasReachedMaxNumberOfProjects,
      userIsTrial,
    } = useAccess(
      computed(() => generateUserWithoutSubscription("2030-08-22"))
    );

    expect(hasReachedMaxNumberOfProjects.value).toBe(true);
    expect(userIsTrial.value).toBe(true);
  });

  test("userWithActiveSubscriptionAndNoTrialMaxProjects", () => {
    const {
      hasReachedMaxNumberOfProjects,
      userIsTrial,
      userHasTranslationQuotas,
    } = useAccess(
      computed(() =>
      ({
        ...generateUserWithSubscription(SubscriptionStatus.ACTIVE, "2020-02-02"),
        ...{ Projects: [{ id: '123' }, { id: '456' }] }
      })
      )
    );

    expect(hasReachedMaxNumberOfProjects.value).toBe(true);
    expect(userIsTrial.value).toBe(false); // user has active subscription so trial is false

    expect(userHasTranslationQuotas.value).toBe(true);
  });


  test("userWithActiveButexpiredSubscription", () => {
    const {
      hasReachedMaxNumberOfProjects,
      userIsTrial,
      userHasTranslationQuotas,
    } = useAccess(
      computed(() =>
      ({
        ...generateUserWithSubscription(SubscriptionStatus.ACTIVE, "2020-02-02"),
        ...{
          Subscriptions: [
            {
              ...generateSubscription(),
              current_period_start: "2020-08-15T11:08:40.000Z",
              periodicity: "year",
              status: SubscriptionStatus.ACTIVE,
            },
          ]
        }
      })
      )
    );

    expect(hasReachedMaxNumberOfProjects.value).toBe(true);
    expect(userIsTrial.value).toBe(true); 

    expect(userHasTranslationQuotas.value).toBe(true);
  });


});
