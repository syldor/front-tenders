import type { Store } from "vuex";
import type { User } from "@/types";

export interface RootState {
  authentication: {
    user: User | null;
    token: string | null;
    isUserLoggedIn: boolean;
  };
}

export type AppStore = Store<RootState>;
