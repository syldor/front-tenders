/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import "@mdi/font/css/materialdesignicons.css";
import "vuetify/styles";
import { VFileUpload } from 'vuetify/labs/VFileUpload'
// Composables
import { createVuetify } from "vuetify";
import { aliases as defaultAliases } from 'vuetify/iconsets/mdi';

import logo from "@/assets/icons/logo.svg";


// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  components: {
    VFileUpload,
  },
  icons: {
    aliases:{
      ...defaultAliases,
      logo,
    }
  },
  theme: {
    defaultTheme: "light",
    themes: {
      light: {
        colors: {
          primary: "#3467d4",
          secondary: "#EFF3F9",
          error: "#D92D1F",
        },
      },
    },
  },
});
