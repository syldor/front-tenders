// import vuetify from '@/plugins/vuetify.ts'
import { describe, it, expect, vi, beforeEach } from "vitest";
import { mount } from "@vue/test-utils";
import { ref } from "vue";
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'


import TopBarElements from "./TopBarElements.vue";
import { createStore } from "vuex";
import { createRouter, createWebHistory } from "vue-router";
import { SubscriptionStatus } from "@/types/enums";


const vuetify = createVuetify({
  components,
  directives,
})


// Mock the store
const store = createStore({
  state() {
    return {
      user: null,
      token: null,
    };
  },
  actions: {
    setUser: vi.fn(),
    setToken: vi.fn(),
  },
});

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/login", name: "login" },
    { path: "/subscription", name: "subscription" },
    { path: "/user-list", name: "user-list" },
  ],
});


describe("Top bar displayed elements", () => {
  beforeEach(() => {
    store.replaceState({
      user: null,
      token: null,
    });
    router.push("/");

  });

  it("renders login button when user is not logged in", () => {
    const wrapper = mount(TopBarElements, {
      props: {
        isUserLoggedIn: false,
        user: null,
      },
      global: {
        plugins: [store, router, vuetify],
      },
    });

    expect(wrapper.find('#login-button').exists()).toBe(true);
    expect(wrapper.find('#logout-button').exists()).toBe(false);
  });

  it("renders logout button when user is logged in", () => {
    const wrapper = mount(TopBarElements, {
      props: {
        isUserLoggedIn: true,
        user: { email: "test@example.com" },
      },
      global: {
        plugins: [store, router, vuetify],
      },
    });

    expect(wrapper.find('#login-button').exists()).toBe(false);
    expect(wrapper.find('#logout-button').exists()).toBe(true);
  });

  it("displays user email when logged in", () => {
    const wrapper = mount(TopBarElements, {
      props: {
        isUserLoggedIn: true,
        user: { email: "test@example.com" },
      },
      global: {
        plugins: [store, router, vuetify],
      },
    });

    expect(wrapper.text()).toContain("test@example.com");
  });

  it("shows admin button for admin users", () => {
    const wrapper = mount(TopBarElements, {
      props: {
        isUserLoggedIn: true,
        user: { email: "admin@example.com", admin: true },
      },
      global: {
        plugins: [store, router, vuetify],
      },
    });

    expect(wrapper.find('#admin-button').exists()).toBe(true);
  });

  it("calls logout action when logout button is clicked", async () => {
    const wrapper = mount(TopBarElements, {
      props: {
        isUserLoggedIn: true,
        user: { email: "test@example.com" },
      },
      global: {
        plugins: [store, router, vuetify],
      },
    });

    await wrapper.find('#logout-button').trigger("click");
  });

});


