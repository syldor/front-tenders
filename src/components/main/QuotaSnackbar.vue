<template>
  <v-snackbar v-model="localSnackbar" color="primary" vertical>
    <div class="text-subtitle-1 pb-2">
      <slot>No more translation quotas</slot>
    </div>

    <v-btn
      class="ma-2"
      :to="{ name: 'subscription' }"
      prepend-icon="mdi-tag-heart"
    >
      Add more
    </v-btn>

    <template v-slot:actions>
      <v-btn
        color="secondary"
        variant="text"
        @click="emit('update:snackbar', false)"
      >
        Close
      </v-btn>
    </template>
  </v-snackbar>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";

const props = withDefaults(
  defineProps<{
    snackbar: boolean;
  }>(),
  {
    snackbar: false,
  }
);

const emit = defineEmits(["update:snackbar"]);

const localSnackbar = ref(props.snackbar);

watch(
  () => props.snackbar,
  (newVal) => {
    localSnackbar.value = newVal;
  }
);

watch(localSnackbar, (newVal) => {
  emit("update:snackbar", newVal);
});
</script>
