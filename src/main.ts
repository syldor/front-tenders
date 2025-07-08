import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import vuetify from "./plugins/vuetify";
import i18n from "./i18n";
import "@mdi/font/css/materialdesignicons.css";
import vue3GoogleLogin from "vue3-google-login";
import VueGtag from "vue-gtag";
import * as Sentry from "@sentry/vue";

const app = createApp(App);

app.use(router);
app.use(store);
app.use(vuetify);
app.use(i18n);

app.use(vue3GoogleLogin, {
  clientId: import.meta.env.VITE_APP_GOOGLE_AUTH_CLIENT_ID,
});

app.use(VueGtag, {
  config: { id: import.meta.env.VITE_APP_GA_MEASUREMENT_ID },
});

Sentry.init({
  app,
  dsn: "https://c89325ebaf1b223cd5e931722d6262de@o4507886443233280.ingest.de.sentry.io/4507886445920336",
  enabled: import.meta.env.VITE_APP_ENV !== 'development',
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration(),
  ],
  // Tracing
  tracesSampleRate: 1.0,
  tracePropagationTargets: ["localhost", /^https:\/\/indesign-translator\.com\/api/],
  replaysSessionSampleRate: 0.1, 
  replaysOnErrorSampleRate: 1.0, 
});

app.mount("#app");
