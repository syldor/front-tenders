import { createStore } from "vuex";
import type { AppStore } from "@/types/store";

import authentication from "./modules/authentication";
import createPersistedState from "vuex-persistedstate";

const store: AppStore = createStore({
  plugins: [createPersistedState()],
  modules: {
    authentication,
  },
});

export default store;
