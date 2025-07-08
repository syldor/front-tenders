import store from "@/store";
import { useRouter } from "vue-router";

export function useLogout() {
  const router = useRouter();

  const logout = () => {
    if (store) {
      store.dispatch("setUser", null);
      store.dispatch("setToken", null);
    }
    router.push("/login");
  };

  return {
    logout,
  };
}
