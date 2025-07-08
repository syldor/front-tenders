<template>
  <div class="d-flex flex-column align-center">
    <h1 class="ma-2">
      Translation quota: {{ formatThousands(userTranslationQuota) }}
    </h1>
    <div class="ma-2 d-flex flex-column quota-table width-100">
      <table>
        <tbody>
          <tr>
            <th>Project name</th>
            <th>No of characters</th>
            <th>Remaining to translate</th>
          </tr>
          <tr v-for="project in projects" :key="project.id">
            <td>{{ project.name }}</td>
            <td>{{ formatThousands(project.char_number) }}</td>
            <td>{{ formatThousands(Number(project.char_number) - Number(project.translated_char_number)) }}</td>
          </tr>
          <tr class="font-weight-bold">
            <td>Total</td>
            <td>{{ formatThousands(totalCharProjects) }}</td>
            <td>{{ formatThousands(totalCharProjects - totalTranslatedCharProjects) }}</td>
          </tr>

          <tr class="my-2">
            <th>Quota needed for all projects</th>
            <th></th>
            <th :class="[neededClass]">
              <span :class="['pa-2']">{{
                formatThousands(neededChars)
              }}</span>
            </th>
          </tr>
        </tbody>
      </table>

      <div class="d-flex align-stretch justify-space-between" v-if="translationQuota">
        <div class="buy-quota-box">
          <h2>Buy more translation quota</h2>
          <p>
            $ {{ translationQuota?.price }} =
            {{ translationQuota?.number_of_units }} characters
          </p>
        </div>
        <div class="buy-quota-box flex-grow-1 d-flex align-center justify-space-around flex-wrap">
          <v-btn class="mr-2" variant="outlined" :disabled="quotaToBuy == 0"
            @click="quotaToBuy = Math.max(0, quotaToBuy - 1)" icon="mdi-minus" color="primary"></v-btn>
          <span class="mr-2">{{ quotaToBuy }}</span>

          <v-btn class="mr-2" variant="outlined" @click="quotaToBuy = quotaToBuy + 1" icon="mdi-plus"
            color="primary"></v-btn>

          <span class="mr-2">x
            {{ formatThousands(translationQuota?.number_of_units) }}
            characters =
            <span class="font-weight-bold">Get </span>
            <span class="font-weight-bold text-primary">{{ formatThousands(charsToBuy) }}
            </span>
            more characters
          </span>
          <ButtonDisabledWithTooltip :conditions="conditions">
            <template #default="slotProps">
              <v-btn color="primary" @click="createCheckoutQuota(translationQuota)" :disabled="slotProps.disabled">
                Pay ${{ charsToBuy * pricePerChar }}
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
import type { Subscription, Project, QuotaPricing, User, Disability } from "@/types";
import {
  formatThousands,
} from "@/helpers";
import MainService from "@/services/MainService";
import { QuotaType } from "@/types/enums";
import StaticDataService from "@/services/StaticDataService";
import ButtonDisabledWithTooltip from "@/components/main/ButtonDisabledWithTooltip.vue";

const props = defineProps<{
  projects: Project[];
  user: User;
  activeSubscriptions: Subscription[];
}>();

const translationQuota = ref<QuotaPricing | undefined>();

const quotaToBuy = ref(0);

const userTranslationQuota = computed(
  () => props.user.translation_quota ?? 0
);

const totalCharProjects = computed(() => {
  return props.projects.reduce(
    (acc, project) => acc + (Number(project.char_number) ?? 0),
    0
  );
});

const totalTranslatedCharProjects = computed(() => {
  return props.projects.reduce(
    (acc, project) => acc + (Number(project.translated_char_number) ?? 0),
    0
  );
});

const charsToBuy = computed(
  () => quotaToBuy.value * (translationQuota.value?.number_of_units ?? 0)
);

const pricePerChar = computed(() => {
  if (translationQuota.value) {
    return (
      translationQuota.value.price / translationQuota.value?.number_of_units
    );
  } else {
    return 1;
  }
});

const neededChars = computed(() =>
  Math.max(totalCharProjects.value - totalTranslatedCharProjects.value - userTranslationQuota.value, 0)
);

const neededClass = computed(() =>
  neededChars.value - charsToBuy.value > 0 ? "bg-error" : "bg-success"
);

const cannotPay = computed(() => props.activeSubscriptions.length == 0)

onMounted(async () => {
  const quotas = (await StaticDataService.index("quota_pricing")).data;

  translationQuota.value = quotas.find(
    (q: QuotaPricing) => q.quota_type === QuotaType.TRANSLATION
  );

  quotaToBuy.value = Math.ceil(
    neededChars.value /
    (translationQuota.value?.number_of_units ?? 5000)
  );
});

const createCheckoutQuota = async (quota_pricing?: QuotaPricing) => {
  if (quota_pricing) {
    const res = (
      await MainService.createCheckoutQuota({
        user_id: props.user.id,
        quota_pricing_id: quota_pricing.id,
        quantity: quotaToBuy.value,
      })
    ).data;

    window.open(res.url);
  }
};

const conditions = computed<Disability[]>(() => [{
  condition: cannotPay,
  text: "Take a subscription before buying quotas"
}])

</script>

<style scoped>
.buy-quota-box {
  border: solid #dce3ee 1px;
  background-color: #eff3f9;
  padding: 20px;
}
</style>
