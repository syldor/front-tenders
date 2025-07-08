import Api from "@/services/Api";

export default {
  index() {
    return Api().get("users");
  },
  get(id) {
    return Api().get(`user/${id}`);
  },
  register(credentials) {
    return Api().post("users", credentials);
  },
  update(credentials) {
    return Api().put("users", credentials);
  },
  delete(id) {
    return Api().delete(`user/${id}`);
  },
};
