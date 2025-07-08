import Api from "@/services/Api";
import type { BaseString } from "@/types";

export default {
  index() {
    return Api().get(`projects`);
  },
  getProject(pid: string) {
    return Api().get(`projects/${pid}`);
  },
  getProjectsWithCount(uid: number) {
    return Api().get(`projects-count/${uid}`);
  },
  getUser(id: number) {
    return Api().get(`user/${id}`);
  },
  indexUsagePlans() {
    return Api().get(`usage-plan/`);
  },
  newProject(payload: any) {
    return Api().post(`project/`, payload);
  },
  // translate_all(pid: string, language: string) {
  //   return Api().get(`translate-project/${language}/${pid}`);
  // },
  download_translated_file(pid: string) {
    return Api().get(`download-translated-file/${pid}`, {
      responseType: "blob",
    });
  },
  translate(project_id: string, base_string_id: number) {
    return Api().get(`translate/${project_id}/${base_string_id}`);
  },
  translateAll(project_id: string) {
    return Api().get(`translate/${project_id}`);
  },
  editWithModel(project_id: string, base_string_id: number) {
    return Api().get(`model/${project_id}/${base_string_id}`);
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
