import Api from "@/services/Api";

export default {
  login(credentials: any) {
    return Api().post("login", credentials);
  },
  sendResetLink(credentials: any) {
    return Api().post("reset-link", credentials);
  },
  updatePassword(credentials: any) {
    return Api().post("update-password", credentials);
  },
  thirdPartyLogin(credentials: any) {
    return Api().post("login-third", credentials);
  },
  register(credentials: any) {
    return Api().put("register", credentials);
  },
};
