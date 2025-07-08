import Api from "@/services/Api";

export default {
  index(table) {
    return Api().get(`static-data/${table}`);
  },
  add(table, data) {
    return Api().put(`static-data/${table}`, data);
  },
  getFiltered(table, where) {
    return Api().post(`static-data/${table}`, where);
  },
  getAfterTime(table, date) {
    return Api().get(`static-data-time/${table}/${date}`);
  },
  delete(table, id) {
    return Api().delete(`static-data/${table}/${id}`);
  },
  update(table, key, data) {
    return Api().put(`static-data/${table}/${key}`, data);
  },
  index(table) {
    return Api().get(`static-data/${table}`);
  },
};
