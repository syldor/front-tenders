import type { User } from "@/types";

const state: {
  token: string | null;
  isUserLoggedIn: boolean;
  user: User | null;
} = {
  token: null,
  user: null,
  isUserLoggedIn: false,
};

const mutations = {
  setToken(state: any, token: string) {
    state.token = token;
    if (token) {
      state.isUserLoggedIn = true;
    } else {
      state.isUserLoggedIn = false;
    }
  },
  setUser(state: any, user: User) {
    state.user = user;
  },
  setUserTranslationQuota(state: any, translation_quota: number) {
    state.user.translation_quota = Number(translation_quota);
  },
};

const actions = {
  setToken({ commit }: any, token: string) {
    commit("setToken", token);
  },
  setUser({ commit }: any, user: User) {
    commit("setUser", user);
  },
  setUserTranslationQuota({ commit }: any, translation_quota: number) {
    commit("setUserTranslationQuota", translation_quota);
  },
};

export default {
  state,
  mutations,
  actions,
};
