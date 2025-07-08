import { onMounted } from "vue";
import store from "@/store";
import MainService from "@/services/MainService";

export function useRefreshUser() {
  const refreshUser = async () => {
    if (
      store.state.authentication.isUserLoggedIn &&
      store.state.authentication.user
    ) {
      const user = (
        await MainService.getUser(store.state.authentication.user.id)
      ).data;
      store.dispatch("setUser", user);
    }
  };

  onMounted(async () => {
    refreshUser();
  });

  return {
    refreshUser,
  };
}
