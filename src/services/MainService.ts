import Api from "@/services/Api";
import type { BaseString } from "@/types";

export default {
  index() {
    return Api().get(`static-data/tender`);
  },
  getTender(pid: string) {
    return Api().get(`tenders/${pid}`);
  },
  getTendersWithCount(uid: number) {
    return Api().get(`tenders-count/${uid}`);
  },
  getUser(id: number) {
    return Api().get(`user/${id}`);
  },
  indexUsagePlans() {
    return Api().get(`usage-plan/`);
  },
  newTender(payload: any) {
    return Api().post(`tender/`, payload);
  },
  // translate_all(pid: string, language: string) {
  //   return Api().get(`translate-tender/${language}/${pid}`);
  // },
  download_translated_file(pid: string) {
    return Api().get(`download-translated-file/${pid}`, {
      responseType: "blob",
    });
  },
  translate(tender_id: string, base_string_id: number) {
    return Api().get(`translate/${tender_id}/${base_string_id}`);
  },
  translateAll(tender_id: string) {
    return Api().get(`translate/${tender_id}`);
  },
  editWithModel(tender_id: string, base_string_id: number) {
    return Api().get(`model/${tender_id}/${base_string_id}`);
  },
  updateAllBaseString(pid: string, payload: BaseString[]) {
    return Api().post(`base_string/${pid}`, payload);
  },
  createCheckoutSession(payload: any) {
    return Api().post(`/checkout-session/subscription`, payload);
  },
  createCheckoutQuota(payload: any) {
    return Api().post(`/checkout-session/quota`, payload);
  },
  updateStripe() {
    return Api().post(`stripe/update`);
  },
  cancelSubscription(payload: { stripe_subscription_id: string; id: number }) {
    return Api().post(`cancel-subscription`, payload);
  },
  upgradeSubscription(payload: {
    id: number;
    new_plan_pricing_id: number;
    is_downgrade: boolean;
  }) {
    return Api().post(`upgrade-subscription`, payload);
  },
};
