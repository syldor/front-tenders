<template>
  <div class="d-flex container">
    <div class="flex-1 d-flex flex-column justify-center align-center" v-if="reset">
      <v-form @submit.prevent="sendResetLink" class="pa-4 form">
        <h1>Password reset</h1>
        <p class="mb-4">Enter your e-mail, if you are registered you will receive a link to reset your password.</p>
        <v-text-field class="my-2" label="Email" v-model="email" variant="underlined"></v-text-field>
        <div :style="{ 'color': isSuccess ? 'green' : 'red' }" v-if="errorMessage">{{ errorMessage }}</div>
        <v-btn color="primary" type="submit" block :disabled="!email" :loading="resetLoading" v-if="!isSuccess"> Send
          reset link </v-btn>
      </v-form>
      <div>
        <div><router-link :to="{ name: 'login' }" @click="loginInit()">Back to login</router-link></div>
      </div>

    </div>
    <div class="flex-1 d-flex flex-column justify-center align-center" v-else-if="token">
      <v-form @submit.prevent="updatePassword" class="pa-4 form">
        <h1>Password reset</h1>
        <p class="mb-4">Set a new password for your account.</p>
        <v-text-field class="my-2" label="Password" v-model="password"
          :append-inner-icon="show ? 'mdi-eye' : 'mdi-eye-off'" :type="show ? 'text' : 'password'"
          @click:append-inner="show = !show" variant="underlined"></v-text-field>

        <div :style="{ 'color': isSuccess ? 'green' : 'red' }" v-if="errorMessage">{{ errorMessage }}</div>
        <v-btn color="primary" type="submit" block :disabled="!password" :loading="resetLoading"
          v-if="!isSuccess">Update password</v-btn>
      </v-form>
      <div>
        <div><router-link :to="{ name: 'login' }" @click="loginInit()">Back to login</router-link></div>
      </div>

    </div>
    <div class="flex-1 d-flex flex-column justify-center align-center" v-else>
      <v-form @submit.prevent="login" class="pa-4 form">
        <h1>{{ isLoginPage ? 'Login' : 'Create an account' }}</h1>
        <p class="mb-4">Welcome{{ isLoginPage ? ' back' : '' }}! Please enter your details.</p>
        <v-text-field class="my-2" label="Email" v-model="email" variant="underlined"></v-text-field>
        <v-text-field class="my-2" label="Password" v-model="password"
          :append-inner-icon="show ? 'mdi-eye' : 'mdi-eye-off'" :type="show ? 'text' : 'password'"
          @click:append-inner="show = !show" variant="underlined"></v-text-field>
        <div style="color: red">{{ errorMessage }}</div>
        <v-btn color="primary" type="submit" block :disabled="!isLoginPage && (!email || !password)"> {{ isLoginPage ?
          'Login' : 'Register' }} </v-btn>
      </v-form>
      <div class="mb-4">or</div>
      <GoogleLogin class="ma-4" :callback="callback" />

      <div v-if="isLoginPage">
        <div>Don't have an account? <router-link :to="{ name: 'register' }">Register</router-link></div>
        <div>Forgotten password? <a @click="resetInit()" class="link">Reset</a></div>
      </div>
      <div v-else>Already have an account? <router-link :to="{ name: 'login' }">Login</router-link></div>

    </div>
    <div class="flex-1 bg-primary d-flex flex-column align-center justify-center" v-if="!mobileView">
      <a class="main-img mb-4" :href="landingURLNoSlash"><img src="/drawing.svg"></img></a>
      <h1 class="">Seamless InDesign translation in any language</h1>
    </div>
  </div>
</template>

<script setup>
import AuthenticationService from "@/services/AuthenticationService.ts";
import { decodeCredential } from 'vue3-google-login'
import { useWindow } from '@/useWindow';

import { ref, computed } from "vue";
import store from "@/store";
import { useRouter, useRoute } from "vue-router";
import { landingURLNoSlash } from "@/helpers";

const router = useRouter();
const route = useRoute();
const { mobileView } = useWindow(1235);

const email = ref("");
const password = ref("");
const errorMessage = ref("");
const isSuccess = ref(false);
const resetLoading = ref(false);
const show = ref(false);
const reset = ref(false);
const token = computed(() => route.query.token);

const isLoginPage = computed(() => route.name === 'login')

const loginInit = () => {
  reset.value = false;
  errorMessage.value = '';
}

const resetInit = () => {
  reset.value = true;
  errorMessage.value = '';
  isSuccess.value = false;
  resetLoading.value = false;
}

const handleLoginSuccess = (response) => {
  store.dispatch("setToken", response.data.token);
  store.dispatch("setUser", response.data.user);
  router.push({ name: 'tenders-list' });
};

const login = async () => {
  try {
    let response = {};
    if (!isLoginPage.value) {
      response = await AuthenticationService.register({
        email: email.value,
        password: password.value,
      });
    }
    else {
      response = await AuthenticationService.login({
        email: email.value,
        password: password.value,
      });
    }
    handleLoginSuccess(response);

  } catch (error) {
    if (error.response.data.message) {
      errorMessage.value = error.response.data.message;
    }
    else {
      switch (error.response.status) {
        case 403:
          errorMessage.value = "Wrong credentials. Please try again.";
          break;
        case 401:
          errorMessage.value = "Wrong credentials. Please try again.";
          break;
        default:
          errorMessage.value = "Wrong credentials. Please try again.";
          break;
      }
    }
  }
};

const sendResetLink = async () => {
  try {
    resetLoading.value = true;
    const response = await AuthenticationService.sendResetLink({
      email: email.value
    });

    isSuccess.value = true;
    errorMessage.value = "Email sent successfully."
    resetLoading.value = false;

  } catch (error) {
    resetLoading.value = false;
    console.log(error.response);
    isSuccess.value = false;
    errorMessage.value = "Error, email not sent.";
  }
};

const updatePassword = async () => {
  try {
    resetLoading.value = true;
    const response = await AuthenticationService.updatePassword({
      password: password.value,
      token: token.value
    });

    handleLoginSuccess(response);

  } catch (error) {
    resetLoading.value = false;
    console.log(error.response);
    isSuccess.value = false;
    switch (error.response.status) {
      case 403:
        errorMessage.value = error.response.data.message;
        break;
      default:
        errorMessage.value = "Error, email not sent.";
        break;
    }

  }
};

const callback = async (googleResponse) => {
  try {
    const response = await AuthenticationService.thirdPartyLogin({
      auth_type: 'GOOGLE',
      payload: googleResponse.credential
    });

    handleLoginSuccess(response);
  }
  catch (err) {
    console.log(err)
  }

}

</script>

<style scoped>
.container {
  height: 100vh;
  overflow: auto;
}

.form {
  width: 60%;
}

.main-img {
  width: 50%;
}
</style>
